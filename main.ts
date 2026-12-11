import{mkdirSync,writeFileSync}from'fs';
const line="Your session has expired, along with the 47 tabs, 3 drafts, and one perfect sentence you will never write again.";
mkdirSync('/output',{recursive:true});
writeFileSync('/output/entry.txt',line);
