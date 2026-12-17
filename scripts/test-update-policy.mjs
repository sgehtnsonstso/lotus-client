import assert from 'node:assert/strict'
import {blockedProjects,folderKey,policyKey,readPolicy} from '../src/updatePolicy.ts'
const db=new Map()
Object.defineProperty(globalThis,'localStorage',{value:{getItem:k=>db.get(k)}})
db.set(policyKey('Retail'), JSON.stringify([folderKey('Example')]))
const blocked=profile=>blockedProjects(readPolicy(profile),[{folder:'EXAMPLE.disabled',curseforge_id:1},{folder:'Other',curseforge_id:3}],new Map([['EXAMPLE.disabled',[{folder:'Example_Config'}]]]),{Example_Config:{id:2},Other:{id:3}},[{mod_id:4,folders:['Example']}],()=>undefined)
assert.deepEqual([...blocked('Retail')],[1,2,4])
assert.equal(blocked('Classic').size,0)
assert.equal(blocked('Retail').has(3),false)
db.set(policyKey('Retail'),'[]')
assert.equal(blocked('Retail').size,0)
console.log('Update exclusions OK')
