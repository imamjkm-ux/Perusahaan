const DB={open(){return new Promise((ok,no)=>{const r=indexedDB.open('company-sim',1);r.onupgradeneeded=()=>r.result.createObjectStore('save');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)})},
 async run(mode,fn){const db=await this.open();return new Promise((ok,no)=>{const t=db.transaction('save',mode),r=fn(t.objectStore('save'));t.oncomplete=()=>{db.close();ok(r.result)};t.onerror=()=>no(t.error)})},
 save(d){return this.run('readwrite',s=>s.put(d,'slot1'))},load(){return this.run('readonly',s=>s.get('slot1'))}};
