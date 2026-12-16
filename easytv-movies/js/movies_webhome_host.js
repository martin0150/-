// 沉浸影院 WebHome 宿主站源：界面在 webhome/movies-*.html，点海报走影音原生搜索播放。
function init(ext){}
function home(){return JSON.stringify({class:[],list:[]});}
function homeVod(){return JSON.stringify({list:[]});}
function category(){return JSON.stringify({list:[],page:1,pagecount:1,total:0});}
function detail(){return JSON.stringify({list:[]});}
function search(){return JSON.stringify({list:[]});}
function play(){return JSON.stringify({parse:0,url:''});}
function destroy(){}
export function __jsEvalReturn(){return{init:init,home:home,homeVod:homeVod,category:category,detail:detail,search:search,play:play,destroy:destroy};}
