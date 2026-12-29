"""Browser smoke test of the workspace, independent of the product renderer."""
import os
from pathlib import Path

from playwright.sync_api import sync_playwright


SOURCE = Path(__file__).resolve().parents[1] / 'skills/object-configurator/assets/playground.mjs'
SETUP = """
window.framesSeen = []
window.app = mountPlayground(document.querySelector('main'), {
    name:'Test case', subtitle: s => s.width + ' mm', light:s=>s.day,
    initial:{width:60, lid:'#fcfcf8', base:'#222222', day:false},
    views:{Assembled:{lift:0}, Exploded:{lift:1}},
    groups:[
      {label:'Profile',options:{Tall:{width:60},Wide:{width:90}}},
      {label:'Lid',key:'lid',colors:{Sky:'#5588ee',Milk:'#fcfcf8'}},
      {label:'Width',key:'width',min:48,max:98,unit:' mm'},
      {label:'Room',options:{Night:{day:false},Day:{day:true}}}
    ],
    setup(canvas){return frame=>framesSeen.push(frame)}
})
"""


def run(browser):
    page = browser.new_page(viewport={'width': 1024, 'height': 720})
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.set_content('<style>body{margin:0}main{height:100dvh}</style><main></main>')
    page.add_script_tag(content=SOURCE.read_text().replace('export function', 'function') + SETUP)
    page.wait_for_function('framesSeen.length > 0')

    def click(name):
        page.get_by_role('button', name=name, exact=True).click()

    click('Lid Sky')
    click('Wide')
    click('Day')
    assert page.locator('small').text_content() == '90 mm'
    assert page.evaluate('app.get()') == dict(width=90, base='#222222', lid='#5588ee', day=True)
    page.locator('input').press('ArrowLeft')
    assert page.locator('output').text_content() == '89 mm'
    assert page.locator('.os-rail button[aria-pressed=true]').count() == 2
    page.locator('canvas').press('ArrowRight')
    page.wait_for_function('framesSeen.at(-1).yaw > 0.4')
    click('Reset view')
    page.wait_for_function('framesSeen.at(-1).yaw === 0.36')
    click('Exploded')
    page.wait_for_function('framesSeen.at(-1).lift > 0.1 && framesSeen.at(-1).lift < 1')
    page.evaluate("""() => {
        document.querySelector('.os-top button').click()
        window.edge = framesSeen.length
    }""")
    page.wait_for_function('framesSeen.length > edge && framesSeen.at(-1).lift === 0')
    assert page.evaluate('framesSeen[edge-1].lift >= framesSeen[edge].lift && framesSeen[edge].lift > 0')
    page.emulate_media(reduced_motion='reduce')
    click('Exploded')
    page.wait_for_function('framesSeen.at(-1).lift === 1')
    assert page.evaluate('app.get()') == dict(width=89, base='#222222', lid='#5588ee', day=True)
    assert page.evaluate('app.canvas.clientWidth + app.rail.clientWidth === 1024')
    page.set_viewport_size(dict(width=375, height=730))
    page.wait_for_function('app.canvas.clientWidth === 375 && app.rail.clientWidth === 375')
    assert page.evaluate('app.canvas.getBoundingClientRect().bottom <= app.rail.getBoundingClientRect().top')
    page.evaluate('app.destroy()')
    assert not page.locator('canvas').count()
    assert not errors, errors
    print('Workspace state, motion, camera, responsive layout and teardown passed.')


if __name__ == '__main__':
    with sync_playwright() as playwright:
        chromium = playwright.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'))
        run(chromium)
        chromium.close()
