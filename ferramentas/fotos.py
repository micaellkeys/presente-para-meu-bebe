from PIL import Image, ImageOps
U="/root/.claude/uploads/8daa9262-7de4-5d00-abea-e56ca8059cd1/"
O="/home/user/natal/fotos/"
def go(src,out,box,w,h):
    im=Image.open(U+src); ex=im.getexif()
    print(src,im.size,"orient",ex.get(274),"gps",bool(ex.get_ifd(34853)))
    im=ImageOps.exif_transpose(im).convert("RGB")
    k=im.width/1500
    if box: im=im.crop(tuple(round(v*k) for v in box))
    im=im.resize((w,h),Image.LANCZOS)
    n=Image.new("RGB",im.size); n.paste(im)   # imagem nova = zero metadados
    n.save(O+out,quality=82,optimize=True,progressive=True)
F=None
go("96539824-image.jpg","premio1.jpg",F,900,1200)
go("5542aed6-image.jpg","premio2.jpg",F,900,1200)
go("3b91496d-image.jpg","premio3.jpg",F,900,1200)
go("4bb9a9af-image.jpg","premio4.jpg",F,900,1200)
for i,(s,b) in enumerate([("c7818a7f-image.jpg",(0,400,1150,1550)),("399f3f98-image.jpg",(420,660,1500,1740)),
 ("c2615d84-image.jpg",(0,100,1500,1600)),("4454ef31-image.jpg",(210,350,1500,1640)),
 ("d65f4d6b-image.jpg",(200,230,1400,1430)),("25d04378-image.jpg",(350,330,1250,1230))],1):
    go(s,f"par{i}.jpg",b,400,400)
go("450192ca-image.jpg","voo1.jpg",(0,300,1350,1650),420,420)
go("75186a03-image.jpg","voo2.jpg",(100,380,1450,1730),420,420)

go("8b08489d-image.jpg","par7.jpg",(0,150,1350,1500),400,400)
go("c745e69d-image.jpg","par8.jpg",(20,330,1480,1790),400,400)
go("1fd6cd69-image.jpg","par9.jpg",(280,680,1500,1900),400,400)
go("7a7e4ead-image.webp","voo3.jpg",(0,820,1450,2270),420,420)
go("c3e7a22f-image.jpg","voo4.jpg",(380,560,1500,1680),420,420)
