// Working titles and original editable one-bar grooves, not approved releases.
// No samples, external music, artist claims, or public catalog entries.
const row=steps=>Array.from({length:16},(_,i)=>steps.includes(i));
const notes=pairs=>Array.from({length:16},(_,i)=>pairs.find(p=>p[0]===i)?.[1]??-1);
const track=(id,title,bpm,preset,octave,drums,melody,colors,scene,description)=>Object.freeze({
 id,title,bpm,kit:'lofi',preset,octave,pattern:Object.freeze(drums.map(s=>Object.freeze(row(s)))),
 melody:Object.freeze(notes(melody)),reverb:.34,flanger:.12,delay:.19,vinyl:.23,pan:0,
 colors:Object.freeze(colors),scene,description
});
export const collectionTitle='Acid Lofi Collection 001';
export const collection=Object.freeze([
 track('soul-district-sessions','Soul District Sessions',82,'piano',4,[[0,7,10],[4,12],[0,2,3,6,8,10,14,15],[12]],[[0,3],[3,7],[6,10],[8,5],[11,8],[14,7]],['#211039','#ff9231','#ff4da7','#1bfd9c'],'neighborhood','Dusty electric piano with a laid-back Soul District groove.'),
 track('midnight-on-mlk','Midnight on MLK',76,'bass',3,[[0,3,8,11],[4,12],[0,2,5,8,10,13,14],[12]],[[0,0],[3,0],[6,7],[8,10],[11,5],[14,7]],['#110b28','#9b53ff','#ff9e36','#42eac1'],'street','Warm low-end and a sparse, rainy nighttime rhythm.'),
 track('northwest-flavors','Northwest Flavors',90,'organ',4,[[0,6,8,14],[4,12],[0,2,4,6,8,10,12,15],[7,12]],[[0,2],[2,5],[5,9],[7,7],[10,5],[13,0],[15,2]],['#172d37','#1bfd9c','#ffb644','#a759e8'],'alberta','Cosmic organ, warm accents and a more energetic Northwest groove.'),
 track('violet-rain','Violet Rain',68,'pad',4,[[0,9],[4,12],[2,6,10,14],[12]],[[0,9],[4,5],[8,0],[12,7]],['#241037','#bc6bf1','#ff5bb0','#ff9c45'],'northleftchef','Slow atmospheric pad and spacious drums for psychedelic rain footage.')
]);
export function collectionTrack(id){return collection.find(t=>t.id===id)||null;}
