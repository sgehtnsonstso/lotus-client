/** Bounded insertion-order cache. Reads refresh recency; active requests use separate maps. */
export class BoundedCache<K,V> extends Map<K,V> {
 constructor(private readonly limit:number){super();}
 override get(key:K):V|undefined {if(!super.has(key))return undefined;const value=super.get(key)!;super.delete(key);super.set(key,value);return value;}
 override set(key:K,value:V):this {super.delete(key);super.set(key,value);while(this.size>this.limit){const oldest=this.keys().next();if(oldest.done)break;super.delete(oldest.value);}return this;}
}
