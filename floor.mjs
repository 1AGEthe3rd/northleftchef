export const goods=[['Acid Lofi vinyl',24],['Studio tee',28],['Poster print',12]];
export function subtotal(counts){
  return goods.reduce((sum,[,price],i)=>sum+price*counts[i],0);
}
export function milestones(clips,bins){
  return [['Explore both crates',bins===2],['Save a practice pitch',clips.length>0],
          ['Pitch two different briefs',new Set(clips.map(c=>c.call)).size>=2]];
}
