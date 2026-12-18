import test from 'node:test';
import assert from 'node:assert/strict';
import {parkingUrl,arrivalDoor,crossedParkingDoor,FRONT_LIMIT} from '../hq1-doorway.mjs';
test('both doors retain application identity',()=>{for(const door of ['cafe','studio']){const u=new URL(parkingUrl(door));assert.equal(u.origin,'https://northleftchef.com');assert.equal(u.searchParams.get('app'),'nlc');assert.equal(u.searchParams.get('door'),door);}});
test('arrival restores matching entrance',()=>{assert.equal(arrivalDoor('?from=hq1&venue=hq1-northleftchef&door=studio').id,'studio');assert.equal(arrivalDoor('?from=hq2'),null);});
test('slow movement crosses doorway boundary',()=>{assert.equal(crossedParkingDoor(-7.5,FRONT_LIMIT-.001,-7.5,FRONT_LIMIT+.001).id,'cafe');});
test('wall and invalid positions do not trigger exit',()=>{assert.equal(crossedParkingDoor(0,6.4,0,6.6),null);assert.equal(crossedParkingDoor(NaN,6.4,0,6.6),null);});
