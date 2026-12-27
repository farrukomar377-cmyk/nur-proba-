// Проба: только логика, 1 класс, три уровня.
{const KEEP=['l1-pattern','l1-odd','l1-seq'];
for(let i=LESSONS.length-1;i>=0;i--)if(!KEEP.includes(LESSONS[i].id))LESSONS.splice(i,1);
for(const k of Object.keys(UNITS))if(k!=='1l')delete UNITS[k];
UNITS['1l']=UNITS['1l'].filter(x=>x.ids.every(id=>KEEP.includes(id)))}
