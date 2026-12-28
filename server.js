const http=require("http"),fs=require("fs"),path=require("path");
const KEY=process.env.GOOGLE_KEY;
if(!KEY){console.error("GOOGLE_KEY set kara");process.exit(1)}
const json=(res,code,data)=>{res.writeHead(code,{"Content-Type":"application/json"});res.end(JSON.stringify(data))};
http.createServer(async(req,res)=>{
  const url=new URL(req.url,"http://x");
  if(url.pathname==="/api/hotels"){
    const place=(url.searchParams.get("place")||"").trim().slice(0,100);
    if(!place)return json(res,400,{error:"ठिकाण टाका"});
    try{
      const r=await fetch("https://places.googleapis.com/v1/places:searchText",{method:"POST",
        headers:{"Content-Type":"application/json","X-Goog-Api-Key":KEY,
          "X-Goog-FieldMask":"places.displayName,places.formattedAddress,places.googleMapsUri"},
        body:JSON.stringify({textQuery:"hotels in "+place,regionCode:"IN"})});
      const d=await r.json();
      if(!r.ok){console.error(d);return json(res,502,{error:"Google कडून माहिती मिळाली नाही"})}
      return json(res,200,{hotels:(d.places||[]).map(p=>({name:p.displayName?.text,address:p.formattedAddress,map:p.googleMapsUri}))});
    }catch(e){console.error(e);return json(res,502,{error:"Server error"})}
  }
  if(url.pathname!=="/"){res.writeHead(404);return res.end("Not found")}
  res.writeHead(200,{"Content-Type":"text/html; charset=utf-8"});
  fs.createReadStream(path.join(__dirname,"public","index.html")).pipe(res);
}).listen(process.env.PORT||3000,()=>console.log("http://localhost:"+(process.env.PORT||3000)));
