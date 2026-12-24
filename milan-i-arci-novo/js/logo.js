/* natpis od tečnog metala na početnoj */
(function(){
  var cv=document.getElementById('metal'),box=document.getElementById('logo');
  var gl=cv.getContext('webgl',{premultipliedAlpha:true,alpha:true,antialias:true});
  if(!gl){return}
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var vs='attribute vec2 p;varying vec2 v;void main(){v=p*0.5+0.5;gl_Position=vec4(p,0.,1.);}';
  var fs=['precision highp float;',
  'uniform sampler2D uM;uniform sampler2D uB;uniform float uT;uniform vec2 uR;',
  'varying vec2 v;',
  'vec3 h3(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx)*2.-1.;}',
  'float n3(vec3 p){vec3 i=floor(p),f=fract(p);vec3 u=f*f*(3.-2.*f);',
  'return mix(mix(mix(dot(h3(i),f),dot(h3(i+vec3(1,0,0)),f-vec3(1,0,0)),u.x),mix(dot(h3(i+vec3(0,1,0)),f-vec3(0,1,0)),dot(h3(i+vec3(1,1,0)),f-vec3(1,1,0)),u.x),u.y),',
  'mix(mix(dot(h3(i+vec3(0,0,1)),f-vec3(0,0,1)),dot(h3(i+vec3(1,0,1)),f-vec3(1,0,1)),u.x),mix(dot(h3(i+vec3(0,1,1)),f-vec3(0,1,1)),dot(h3(i+vec3(1,1,1)),f-vec3(1,1,1)),u.x),u.y),u.z);}',
  'void main(){',
  ' float a=texture2D(uM,v).a; if(a<0.002){gl_FragColor=vec4(0.);return;}',
  ' vec2 px=vec2(2.)/uR;',
  ' float l=texture2D(uB,v-vec2(px.x,0.)).a,r=texture2D(uB,v+vec2(px.x,0.)).a,d=texture2D(uB,v-vec2(0.,px.y)).a,u=texture2D(uB,v+vec2(0.,px.y)).a;',
  ' vec2 g=vec2(r-l,u-d);',
  ' vec2 q=v*vec2(uR.x/uR.y,1.);',
  ' float w1=n3(vec3(q*2.2,uT*.25)),w2=n3(vec3(q*2.2+4.1,uT*.25+7.));',
  ' vec2 flow=vec2(n3(vec3(q*3.5+vec2(w1,w2)*1.4,uT*.35)),n3(vec3(q*3.5+vec2(w2,w1)*1.4+9.,uT*.35)));',
  ' vec3 N=normalize(vec3(-g*7.+flow*.55,1.));',
  ' vec3 R=reflect(vec3(0.,0.,-1.),N);',
  ' float y=R.y*.5+.5+.12*sin(R.x*4.+uT*.6)+.08*w1;',
  ' vec3 c=mix(vec3(.04),vec3(.92),smoothstep(.38,.5,y));',
  ' c=mix(c,vec3(.18,.19,.22),smoothstep(.62,.95,y));',
  ' c+=vec3(1.)*pow(max(0.,1.-abs(y-.56)*9.),3.)*.9;',
  ' c+=vec3(.9)*pow(max(0.,1.-abs(y-.2)*14.),3.)*.35;',
  ' float f=clamp(1.-N.z,0.,1.)*2.2+.35*w2;',
  ' vec3 ir=.5+.5*cos(6.2831*(f+uT*.04+vec3(0.,.33,.67)));',
  ' c=mix(c,c*(.6+ir*1.1),.45*clamp(f,0.,1.));',
  ' c*=vec3(1.,1.,1.03);',
  ' gl_FragColor=vec4(c*a,a);',
  '}'].join('\n');
  function sh(t,s){var o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o}
  var pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,vs));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(pr);
  if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return;
  gl.useProgram(pr);
  var b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
  var loc=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);
  var texs=[gl.createTexture(),gl.createTexture()];
  texs.forEach(function(t,i){gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)});
  gl.uniform1i(gl.getUniformLocation(pr,'uM'),0);gl.uniform1i(gl.getUniformLocation(pr,'uB'),1);
  var uR=gl.getUniformLocation(pr,'uR'),uT=gl.getUniformLocation(pr,'uT');
  var W=0,H=0;
  function build(){
    var dpr=Math.min(window.devicePixelRatio||1,2);
    W=Math.max(2,Math.round(box.clientWidth*dpr));H=Math.max(2,Math.round(box.clientHeight*dpr));
    cv.width=W;cv.height=H;
    var mk=document.createElement('canvas');mk.width=W;mk.height=H;var x=mk.getContext('2d');
    var txt=window.brend?window.brend():'Svrati',s=H*0.62;
    x.font='900 '+s+'px Unbounded';var m=x.measureText(txt).width;s=Math.min(s,s*W*0.94/m);
    x.font='900 '+s+'px Unbounded';x.textAlign='center';x.fillStyle='#fff';x.fillText(txt,W/2,H/2+s*0.36);
    var bl=document.createElement('canvas');bl.width=W;bl.height=H;var bx=bl.getContext('2d');
    bx.filter='blur('+Math.max(2,Math.round(s*0.05))+'px)';bx.drawImage(mk,0,0);
    gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,texs[0]);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,mk);
    gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,texs[1]);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,bl);
    gl.uniform2f(uR,W,H);gl.viewport(0,0,W,H);
  }
  var t=4,last=0,visible=true,running=false;
  function draw(){gl.uniform1f(uT,t);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}
  var paused=false;
  function loop(now){if(!visible||paused){running=false;return}
    if(last)t+=Math.min(.05,(now-last)/1000);last=now;draw();requestAnimationFrame(loop)}
  function start(){if(reduce){draw();return}if(!running){running=true;last=0;requestAnimationFrame(loop)}}
  function init(){build();box.classList.add('gl');start();
    if('IntersectionObserver' in window)new IntersectionObserver(function(e){visible=e[0].isIntersecting;if(visible)start()}).observe(box);
    var rt;window.addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(function(){var w=Math.round(box.clientWidth*Math.min(window.devicePixelRatio||1,2));if(w!==W){build();if(reduce)draw()}},150)});
  }
  if(document.fonts&&document.fonts.load){Promise.all([document.fonts.load('900 100px Unbounded','Svrati Милан')]).then(init,init)}else{init()}
  /* naše ime na izabranom jeziku */
  document.addEventListener('jezik',function(){if(!W)return;build();if(reduce||!running)draw()});
})();
