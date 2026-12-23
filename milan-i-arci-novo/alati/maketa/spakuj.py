import os,json,sys;os.environ['OPENCV_IO_ENABLE_OPENEXR']='1'
import cv2,bpy,numpy as np
D=os.path.dirname(os.path.abspath(__file__));I=sys.argv[1]
def l(n,s):
    im=bpy.data.images.load(f'{D}/{n}.exr');im.colorspace_settings.name='Non-Color';w,h=im.size;a=np.empty(w*h*4,np.float32);im.pixels.foreach_get(a);return (a.reshape(h,w,4)[::-1,:,:3]@np.array([.299,.587,.114],np.float32)).copy()
for k,o in(('z','zemlja'),('k','kuca')):
    a=l(k+'_nebo',0);b=l(k+'_lampe',0) if os.path.exists(f'{D}/{k}_lampe.exr') else a*0
    if b.shape!=a.shape:b=cv2.resize(b,a.shape[::-1],interpolation=cv2.INTER_LINEAR)
    print(o,a.max(),np.percentile(a[a>0],[5,50,95]),b.max(),np.percentile(b[b>0],[50,95,99.5]) if b.max()>0 else '')
    a=cv2.bilateralFilter(np.clip(a,0,1.2),5,.12,2);b=cv2.bilateralFilter(np.clip(b,0,12),7,.15,3)
    r=np.clip(a/1.1,0,1);g=np.sqrt(b/(b+.9))
    if o=='zemlja':r[-24:,:24]=.62;g[-24:,:24]=.44
    im=np.dstack([np.zeros_like(r),g,r])
    cv2.imwrite(f'{I}/svetlo-{o}.webp',(im*255).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,86])
