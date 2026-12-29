// Best-effort per-instance throttle. Distributed enforcement is provided by
// the platform edge rules on the unauthenticated entry points.
export function makeLimiter({limit,windowMs,maxKeys=1024,now=Date.now}){
  const buckets=new Map();
  return key=>{
    const time=now();
    let bucket=buckets.get(key);
    if(bucket&&time>=bucket.until){buckets.delete(key);bucket=undefined}
    if(!bucket){
      if(buckets.size>=maxKeys){
        for(const [id,state]of buckets)if(time>=state.until)buckets.delete(id);
        if(buckets.size>=maxKeys)buckets.delete(buckets.keys().next().value);
      }
      bucket={n:0,until:time+windowMs};
      buckets.set(key,bucket);
    }
    if(bucket.n>=limit)return false;
    bucket.n++;
    return true;
  };
}
