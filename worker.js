export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (request.method === "OPTIONS") return new Response(null,{headers:cors()});
    if (url.pathname === "/api/detect" && request.method === "POST") {
      try {
        const form = await request.formData();
        const image = form.get("image");
        if (!image || typeof image === "string") return json({error:"Please upload an image."},400);
        if (image.size > 10*1024*1024) return json({error:"Maximum file size is 10MB."},413);
        const fd = new FormData();
        fd.append("media", image, image.name || "upload.jpg");
        fd.append("models","genai,deepfake,recapture,type,face,text");
        fd.append("api_user",env.SIGHTENGINE_API_USER);
        fd.append("api_secret",env.SIGHTENGINE_API_SECRET);
        const r=await fetch("https://api.sightengine.com/1.0/check.json",{method:"POST",body:fd});
        const d=await r.json();
        if(!r.ok || d.status!=="success") return json({error:"Detection provider error.",provider:d},502);
        const ai=Number(d?.type?.ai_generated||0), df=Number(d?.type?.deepfake||d?.deepfake?.score||0), rc=Number(d?.type?.recapture||d?.recapture?.score||0);
        const gens=d?.type?.ai_generators||{}, top=Object.entries(gens).sort((a,b)=>Number(b[1])-Number(a[1]))[0];
        return json({ai_generated:ai,not_ai_generated:1-ai,deepfake:df,recapture:rc,generator:top&&Number(top[1])>.1?top[0]:null,generators:gens,image_type:d?.type?.photo!=null?"Photo":d?.type?.illustration!=null?"Illustration":null,face_count:Array.isArray(d?.faces)?d.faces.length:Number(d?.face?.count||0),text_detected:Array.isArray(d?.text?.detections)?d.text.detections.length>0:!!d?.text,request_id:d?.request?.id||null});
      } catch(e){ return json({error:"Could not analyze this image."},500); }
    }
    return env.ASSETS.fetch(request);
  }
};
function cors(){return {"Access-Control-Allow-Origin":"*","Access-Control-Allow-Methods":"GET,POST,OPTIONS","Access-Control-Allow-Headers":"Content-Type"}}
function json(x,status=200){return new Response(JSON.stringify(x),{status,headers:{"content-type":"application/json;charset=UTF-8",...cors()}})}
