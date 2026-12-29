// Millimetres, right-handed, Z up. Adapt the render root if the viewer uses Y up.
// Rows are rings of xyz points, CCW seen from above. Align index 0 at the same
// landmark. Use one-point rows for the two poles of a solid, e.g.
// loft([[[0,0,0]], ring(20,0), ring(18,8), [[0,0,8]]])
// For an open tube, trace the wall section in order and close the section:
// loft([ring(20,0),ring(18,8),ring(16,8),ring(18,0)],true)
// Never duplicate the first point or first row. This joins rings, not arbitrary
// polygons. Inspect crossings and thickness separately. No dependency on THREE.
export function ring(radius,z,n=96) {
  if(!Number.isInteger(n)||n<3) throw Error('Need at least three segments')
  return Array.from({length:n},(_,i)=>{
    const a=2*Math.PI*i/n, r=typeof radius==='function'?radius(a):radius
    if(!(r>0 && Number.isFinite(r))) throw Error('Invalid radius')
    return [r*Math.cos(a),r*Math.sin(a),z]
  })
}
function normal(a,b,c){
  const [x,y,z]=b.map((v,i)=>v-a[i]), [u,v,w]=c.map((s,i)=>s-a[i])
  return [y*w-z*v,z*u-x*w,x*v-y*u]
}
export function loft(rows,closed=false){
  if(rows.length<3) throw Error('Need at least three rows')
  const n=rows[1].length, vertices=[], faces=[]
  const starts=rows.map((row,i)=>{
    const pole=!closed && (i===0||i===rows.length-1)
    if(n<3 || row.length!==(pole?1:n)) throw Error('Check pole and ring counts')
    const start=vertices.length
    for(const p of row){
      if(p.length!==3 || !p.every(Number.isFinite)) throw Error('Invalid xyz point')
      const q=p.map(Math.fround)
      if(!q.every(Number.isFinite)) throw Error('STL coordinate overflow')
      vertices.push(q)
    }
    return start
  })
  const index=(i,j)=>starts[i]+j%rows[i].length
  for(let i=0;i<rows.length-(closed?0:1);i++){
    const k=(i+1)%rows.length
    for(let j=0;j<n;j++){
      const a=index(i,j),b=index(i,j+1),c=index(k,j+1),d=index(k,j)
      if(a!==b) faces.push([a,b,c])
      if(c!==d) faces.push([a,c,d])
    }
  }
  let volume=0
  for(const [i,j,k] of faces){
    const p=vertices[i],v=normal(p,vertices[j],vertices[k])
    if(!Math.hypot(...v)) throw Error('Collapsed triangle')
    volume+=p.reduce((sum,x,h)=>sum+x*v[h],0)/6
  }
  if(!Number.isFinite(volume)||volume<=0) throw Error('Check profile winding or volume')
  return {vertices,faces,volume}
}
// Use vertices.flat() as a position attribute and faces.flat() as the index.
// Save new Blob([binarySTL(mesh)],{type:'model/stl'}) in the download handler.
export function binarySTL({vertices,faces}){
  const data=new DataView(new ArrayBuffer(84+50*faces.length))
  data.setUint32(80,faces.length,true)
  let offset=84
  for(const face of faces){
    const points=face.map(i=>vertices[i]), v=normal(...points), length=Math.hypot(...v)
    if(!length) throw Error('Invalid triangle')
    for(const vector of [v.map(x=>x/length), ...points]){
      for(const x of vector){ data.setFloat32(offset,x,true); offset+=4 }
    }
    offset+=2
  }
  return new Uint8Array(data.buffer)
}
