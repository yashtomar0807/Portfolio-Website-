"""Reproducible, hand-drawn SVG game assets. No remote sprite or audio dependencies."""
from pathlib import Path
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen
import random
P=Path(__file__).parent
random.seed(27)
font={
'A':['01110','11011','11011','11111','11011','11011','11011'],
'B':['11110','11011','11011','11110','11011','11011','11110'],
'C':['01111','11000','11000','11000','11000','11000','01111'],
'D':['11110','11011','11011','11011','11011','11011','11110'],
'E':['11111','11000','11000','11110','11000','11000','11111'],
'F':['11111','11000','11000','11110','11000','11000','11000'],
'G':['01111','11000','11000','11011','11011','11011','01111'],
'H':['11011','11011','11011','11111','11011','11011','11011'],
'I':['11111','00100','00100','00100','00100','00100','11111'],
'J':['00111','00011','00011','00011','11011','11011','01110'],
'K':['11011','11011','11110','11100','11110','11011','11011'],
'L':['11000','11000','11000','11000','11000','11000','11111'],
'M':['11011','11111','11111','11011','11011','11011','11011'],
'N':['11011','11111','11111','11111','11011','11011','11011'],
'O':['01110','11011','11011','11011','11011','11011','01110'],
'P':['11110','11011','11011','11110','11000','11000','11000'],
'Q':['01110','11011','11011','11011','11011','11110','01111'],
'R':['11110','11011','11011','11110','11100','11011','11011'],
'S':['01111','11000','11000','01110','00011','00011','11110'],
'T':['11111','00100','00100','00100','00100','00100','00100'],
'U':['11011','11011','11011','11011','11011','11011','01110'],
'V':['11011','11011','11011','11011','11011','01110','00100'],
'W':['11011','11011','11011','11011','11111','11111','01010'],
'X':['11011','11011','01110','00100','01110','11011','11011'],
'Y':['11011','11011','01110','00100','00100','00100','00100'],
'Z':['11111','00011','00110','00100','01100','11000','11111'],
'0':['01110','11011','11011','11011','11011','11011','01110'],
'1':['00100','01100','00100','00100','00100','00100','01110'],
'2':['01110','11011','00011','00110','01100','11000','11111'],
'3':['11110','00011','00011','01110','00011','00011','11110'],
'4':['11011','11011','11011','11111','00011','00011','00011'],
'5':['11111','11000','11000','11110','00011','00011','11110'],
'6':['01110','11000','11000','11110','11011','11011','01110'],
'7':['11111','00011','00110','00100','01100','01100','01100'],
'8':['01110','11011','11011','01110','11011','11011','01110'],
'9':['01110','11011','11011','01111','00011','00011','01110'],
'.':['0','0','0','0','0','1','1'], ':':['0','1','1','0','1','1','0'],
'-':['000','000','000','111','000','000','000'], '!':['1','1','1','1','1','0','1'],
}
fb=FontBuilder(1000,isTTF=True)
order=['.notdef','space']+[f'g{ord(c)}' for c in font]
fb.setupGlyphOrder(order)
cm={32:'space'}
for c in font:
 cm[ord(c)]=f'g{ord(c)}'
 if c.isalpha():cm[ord(c.lower())]=f'g{ord(c)}'
fb.setupCharacterMap(cm)
glyphs={}; metrics={}
for name in order:
 pen=TTGlyphPen(None)
 c=next((c for c in font if f'g{ord(c)}'==name),None)
 if c:
  for row,line in enumerate(font[c]):
   for col,v in enumerate(line):
    if v=='1':
     x=col*100; y=(6-row)*100
     pen.moveTo((x,y));pen.lineTo((x+100,y));pen.lineTo((x+100,y+100));pen.lineTo((x,y+100));pen.closePath()
 glyphs[name]=pen.glyph();metrics[name]=((len(font[c][0])*100+140) if c else 400,0)
fb.setupGlyf(glyphs);fb.setupHorizontalMetrics(metrics);fb.setupHorizontalHeader(ascent=850,descent=-150)
fb.setupNameTable({'familyName':'Pocket Pixel','styleName':'Regular','uniqueFontIdentifier':'PocketPixel1','fullName':'Pocket Pixel','psName':'PocketPixel'})
fb.setupOS2(sTypoAscender=850,sTypoDescender=-150,usWinAscent=850,usWinDescent=150);fb.setupPost();fb.save(P/'pocket-pixel.ttf')

def svg(body,w=960,h=600):return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" shape-rendering="crispEdges">{body}</svg>'
def rect(x,y,w,h,c,extra=''):return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{c}" {extra}/>'
def path(d,c,extra=''):return f'<path d="{d}" fill="{c}" {extra}/>'
tree=rect(38,65,18,38,'#725136')+rect(46,65,10,38,'#9e7751')+path('M30 8h34v6h12v12h10v14h8v26h-8v14H74v10H22V80H10V66H2V40h8V26h10V14h10Z','#265c4b')+path('M32 8h30v6h12v14h10v14h8v18H80v12H64v8H26V70H14V54H8V40h12V24h12Z','#35765a')+path('M34 12h24v8h16v14h8v12H68v10H44v-8H28V34H18v-8h16Z','#4a9364')+path('M40 18h16v8h12v8H50v8H32V30h8Z','#66aa6e')+rect(16,60,12,8,'#458c60')+rect(64,64,10,6,'#458c60')
defs=f'''<defs><pattern id="grass" width="48" height="40" patternUnits="userSpaceOnUse">{rect(0,0,48,40,'#8fbe73')}{path('M8 11h3v3H8zM30 30h3v3h-3zM18 36h2v2h-2z','#7faf66')}{path('M34 8h3v3h-3zM4 28h3v3H4z','#9ecb7e')}</pattern><pattern id="sand" width="48" height="40" patternUnits="userSpaceOnUse">{rect(0,0,48,40,'#e5c99b')}{path('M8 11h3v2H8zM30 30h3v2h-3z','#d5b98d')}{rect(21,20,4,2,'#eddaad')}</pattern><pattern id="water" width="64" height="36" patternUnits="userSpaceOnUse">{rect(0,0,64,36,'#69b6c0')}{path('M8 10h18v3H8zM35 27h22v3H35z','#97d7d2')}</pattern><g id="tree">{tree}</g><g id="flower">{rect(4,6,2,8,'#4e8650')}{path('M2 2h6v2h2v4H6v2H2V8H0V4h2Z','#fff0bb')}{rect(4,4,2,2,'#d48b49')}</g><g id="redflower">{rect(4,6,2,8,'#4e8650')}{path('M2 2h6v2h2v4H6v2H2V8H0V4h2Z','#e79988')}{rect(4,4,2,2,'#f3e0a4')}</g><g id="tuft">{path('M0 12V4l4 4V0l4 8 4-4v8Z','#548e53')}{path('M4 12V8l4 2v2Z','#6ca25e')}</g></defs>'''
b=[defs,rect(0,0,960,600,'url(#grass)')]
# Path and grass edging.
b += [path('M0 382H605V302h109v80h246v77H714v141H605V459H0Z','#74a261'),path('M0 390H615V306h89v84h256v60H704v150h-89V450H0Z','url(#sand)')]
b += [rect(0,390,615,4,'#f0d8ab'),rect(704,390,256,4,'#f0d8ab'),rect(615,319,4,70,'#f0d8ab')]
# Pond, grass border and stony bank.
b += [path('M112 230h214v10h30v18h16v74h-18v22h-30v10H116v-10H92v-20H80v-74h14v-18h18Z','#63975e'),path('M116 236h204v10h28v16h16v64h-18v20h-28v10H120v-10H98v-18H88v-62h14v-18h14Z','#cfcd9b'),path('M120 244h194v10h28v14h14v52h-18v20h-26v8H124v-10h-20v-16h-8v-50h12v-16h12Z','url(#water)'),path('M120 244h194v8H124v10h-16v16H96v-6h12v-16h12Z','#4b9aa9')]
for x,y in [(150,276),(260,303),(306,269)]: b += [rect(x,y,22,4,'#b4e3d8'),rect(x+6,y+5,12,2,'#8bccc7')]
# Fences.
for x1,x2,y in [(72,487,174),(822,908,194)]:
 b += [rect(x1,y+6,x2-x1,6,'#b7a77f'),rect(x1,y+19,x2-x1,5,'#897e60')]
 for x in range(x1,x2,28):b += [rect(x,y,8,33,'#e7d6aa'),rect(x+6,y,3,33,'#b9a47b'),rect(x,y-3,8,3,'#f5e4b7')]
# House shadow, foundation, walls.
b += [rect(530,193,272,148,'#71905c'),rect(530,195,258,135,'#706f5a'),rect(536,192,246,132,'#dfd7b6'),rect(536,198,246,6,'#b7a583'),rect(536,277,246,5,'#c9b897'),rect(536,307,246,16,'#b5a88b')]
for y in [216,242,268,294]:b += [rect(538,y,240,2,'#cbc2a1')]
# Chimney and roof with shingles.
b += [rect(723,110,28,50,'#797970'),rect(719,108,36,10,'#b6ae99'),rect(727,121,20,6,'#9b9783')]
b += [path('M564 130h184v10h12v12h12v12h12v12h12v26H520v-26h12v-12h12v-12h10v-12h10Z','#75494b'),path('M566 126h180v10h12v12h12v12h12v12h12v22H524v-22h12v-12h12v-12h10v-12h8Z','#bd6654')]
for y in [142,156,170,184]:
 inset=max(0,(184-y)//14*11)
 b += [rect(529+inset,y,260-inset*2,3,'#934e49'),rect(529+inset,y-2,260-inset*2,2,'#d37e62')]
 for x in range(540+inset+(14 if y%28 else 0),785-inset,28):b += [rect(x,y-10,2,10,'#a9564c')]
b += [rect(520,194,278,8,'#653f3c'),rect(526,202,266,5,'#9d8d73')]
# Windows with sills.
for x in [557,714]:
 b += [rect(x,226,44,46,'#877a68'),rect(x+4,230,36,34,'#c2e4db'),rect(x+4,234,16,26,'#6cabb6'),rect(x+24,234,12,26,'#6cabb6'),rect(x+4,244,32,4,'#e3e4c4'),rect(x+20,230,4,34,'#e3e4c4'),rect(x-4,269,52,7,'#99836b')]
# Door and steps.
b += [rect(637,234,46,90,'#a18d70'),rect(641,238,38,86,'#725340'),rect(645,242,30,74,'#8d6a4c'),rect(649,247,22,28,'#b68d5e'),rect(650,284,18,25,'#805a40'),rect(669,280,4,5,'#ebd68e'),rect(631,321,58,8,'#e4d2ac'),rect(624,329,72,8,'#c6b78e')]
# House label sign, no second building.
b += [rect(828,340,6,42,'#856447'),rect(801,329,62,34,'#836846'),rect(805,332,54,26,'#f0ddb1'),rect(813,340,38,3,'#8d7a55'),rect(821,348,22,3,'#8d7a55')]
# Decorative garden beds and grass.
for x,y,w,h in [(87,479,278,68),(770,460,103,54),(411,242,66,83)]:
 for yy in range(y,y+h,18):
  for xx in range(x,x+w,17): b.append(f'<use href="#tuft" x="{xx}" y="{yy}"/>')
for x,y in [(452,333),(469,349),(450,365),(764,351),(781,366),(760,382),(438,502),(456,512),(470,495),(179,204),(197,211),(158,214),(820,267),(837,286),(858,276)]: b.append(f'<use href="#{"redflower" if x%2 else "flower"}" x="{x}" y="{y}"/>')
# Stepping stones.
for x,y in [(490,400),(515,421),(567,407),(739,415),(204,420),(607,497),(670,545)]: b += [rect(x,y,15,7,'#d7bd90'),rect(x+2,y,10,2,'#f0d4a6')]
# Trees are rendered in layers by the React map for correct sprite overlap.
P.joinpath('outdoor.svg').write_text(svg(''.join(b)))
P.joinpath('tree.svg').write_text(svg(tree,96,106))
# Pokemon sprites, redrawn in a compact pixel style.
pika=path('M3 0h4v5h3v9H6V8H3ZM23 0h4v8h-3v6h-4V5h3Z','#f5cf53')+rect(3,0,4,4,'#344347')+rect(23,0,4,4,'#344347')+path('M7 10h16v4h4v17h-4v6H7v-6H3V17h4Z','#e7b53c')+path('M8 12h14v4h3v11H5V17h3Z','#f8d95b')+rect(8,17,3,4,'#314446')+rect(19,17,3,4,'#314446')+rect(5,24,5,4,'#d96c4f')+rect(21,24,5,4,'#d96c4f')+rect(14,25,3,2,'#6f523b')+rect(6,35,6,3,'#b68d36')+rect(19,35,6,3,'#b68d36')+path('M27 29v-8h5V11h7v9h-5v8h-4v7h-4Z','#f3ce4d')
P.joinpath('pikachu.svg').write_text(svg(pika,40,40))
bulba=path('M10 12V4h6V0h12v5h7v15Z','#45825c')+path('M16 8V4h10v4h6v9H14Z','#68a968')+path('M3 15h23v4h8v12h-4v5h-7v-4H11v5H4v-5H0V20h3Z','#69b6a0')+rect(3,12,5,9,'#78c5a9')+rect(23,12,5,9,'#78c5a9')+rect(4,22,4,5,'#f8edcd')+rect(22,22,4,5,'#f8edcd')+rect(5,22,2,4,'#9c5554')+rect(23,22,2,4,'#9c5554')+rect(12,29,6,2,'#46866f')+rect(10,19,5,4,'#448c79')
P.joinpath('bulbasaur.svg').write_text(svg(bulba,36,40))
# Four Pokemon protagonists: Red, Leaf, Brendan, May; custom guide from reference.
for char,skin,hair,shirt,hat in [('red','#e8b18a','#403b37','#c94f48','#d9554e'),('leaf','#e5b18b','#73503a','#76a998','#eee4bc'),('brendan','#bc936d','#e7e5d5','#627a70','#e9e7db'),('may','#edbe95','#734534','#d15f51','#cc554a'),('yash','#c49b7a','#343331','#a5a9a7',None)]:
 body=path('M7 20h12v2h3v9h-4v6h-5v-8h-2v8H6v-6H3v-9h4Z','#303f41')+rect(6,35,6,3,'#e5e3cd')+rect(15,35,6,3,'#e5e3cd')+rect(6,34,6,2,'#3a4645')+rect(15,34,6,2,'#3a4645')+path('M7 19h12v3h3v8h-5v-7H9v7H4v-8h3Z',shirt)+rect(12,20,2,10,'#e7e3d4')+rect(3,27,4,5,skin)+rect(19,27,4,5,skin)+path('M5 6h16v3h2v9h-4v4H8v-4H4V9h1Z',hair)+rect(7,9,13,10,skin)+rect(7,8,13,3,hair)+rect(7,10,3,3,hair)+rect(10,13,2,3,'#303a38')+rect(17,13,2,3,'#303a38')
 if char=='yash':body += path('M5 5h3V2h9v2h4v4h2v4h-4V9h-5v2H8v3H5Z',hair)+path('M8 17h3v2h5v-2h4v4h-3v2h-6v-2H8Z','#3a3631')+rect(9,16,9,2,'#504035')+rect(16,23,2,4,'#626b69')
 else:body += path('M6 5h3V2h11v3h3v5H4V7h2Z',hat)+rect(10,4,7,4,'#ecebd7')+rect(3,10,21,3,hat)
 if char in ['leaf','may']:body+=rect(3,13,4,12,hair)+rect(20,13,3,12,hair)
 P.joinpath(char+'.svg').write_text(svg(body,28,40))
# Interior with wall details and timber flooring.
b=[f'<defs><pattern id="floor" width="96" height="48" patternUnits="userSpaceOnUse">{rect(0,0,96,48,"#c6a579")}{path("M0 0h96v2H0ZM0 24h96v2H0ZM48 0h2v24h-2ZM0 24h2v24H0Z","#ac8c66")}{rect(4,5,36,2,"#d3b68a")}{rect(53,29,35,2,"#d3b68a")}</pattern></defs>',rect(0,0,960,600,'#36584e'),rect(130,54,704,510,'#29473f'),rect(142,62,676,480,'#6c7866'),rect(150,135,660,405,'url(#floor)'),rect(150,62,660,83,'#e2d8b6'),rect(150,62,660,8,'#b6b08f'),rect(150,132,660,13,'#8e8163'),rect(150,145,660,5,'#665d48')]
# wallpaper
for x in range(165,800,32):b+=[rect(x,83,2,31,'#d2cba9'),rect(x-3,96,8,2,'#d2cba9')]
# rug
b += [rect(396,287,215,169,'#a57356'),rect(400,291,207,161,'#d4b078'),rect(407,298,193,147,'#638e7b'),rect(415,306,177,131,'#86aa8a'),rect(423,314,161,115,'#92b594'),rect(430,322,147,99,'#87ab8c')]
# bed
b += [rect(191,153,116,142,'#6d5741'),rect(195,157,108,129,'#d8cfac'),rect(200,162,98,32,'#f5ecd1'),rect(207,166,83,22,'#e5dec0'),rect(197,210,104,70,'#6c94a0'),rect(202,215,94,58,'#83acb4'),rect(202,218,94,6,'#a7ced0'),rect(197,278,104,9,'#805f48'),rect(191,280,8,15,'#654e3e'),rect(299,280,8,15,'#654e3e')]
# photo frame
b += [rect(370,79,66,58,'#87704f'),rect(375,84,56,48,'#f0dfaf'),rect(380,89,46,38,'#80ac9c'),path('M382 121v-9h9v-5h13v8h12v7Z','#477c60'),rect(405,94,10,10,'#f3da9c'),rect(366,136,75,6,'#a18b63')]
# window
b += [rect(492,77,80,53,'#967e5b'),rect(497,82,70,42,'#9bc8c5'),rect(531,82,5,42,'#f0e5bd'),rect(497,101,70,5,'#f0e5bd'),rect(484,74,12,61,'#628b7d'),rect(569,74,12,61,'#628b7d'),rect(489,130,88,8,'#b59e76')]
# computer desk
b += [rect(637,175,133,54,'#795b42'),rect(642,180,123,43,'#af845b'),rect(639,223,9,14,'#69513d'),rect(759,223,9,14,'#69513d'),rect(664,144,80,51,'#3e4e4b'),rect(670,150,68,37,'#75a89c'),path('M677 160h15v3h-15ZM677 169h30v3h-30ZM677 178h20v3h-20Z','#c1ddae'),rect(697,195,13,8,'#475951'),rect(681,201,45,5,'#475951'),rect(668,211,70,6,'#dbcaa7')]
# bookshelf
b += [rect(640,321,133,79,'#6b533f'),rect(645,326,123,67,'#98744e')]
for i,col in enumerate(['#6d8f88','#bc705a','#ddc797','#779f89','#bd925f','#c9b28a','#628b9a','#bc705a','#dccb98']):b+=[rect(649+i*13,332+(i%3)*3,9,25-(i%3)*3,col),rect(651+i*13,337+(i%3)*3,5,2,'#e8dbad')]
b += [rect(643,360,128,5,'#5c4e3d')]
for i,col in enumerate(['#d3b578','#669586','#b87660','#799fa2','#e1c99e','#a6ac78','#b87660','#669586','#d3b578']):b+=[rect(649+i*13,367,10,23,col),rect(651+i*13,382,6,2,'#e8dbad')]
# mailbox
b += [rect(358,356,11,43,'#795f45'),rect(338,334,53,37,'#527d70'),rect(342,329,43,38,'#76a194'),rect(348,338,30,5,'#34594e'),rect(386,325,4,24,'#bb6654'),rect(390,325,12,8,'#ce7c60'),rect(350,352,25,12,'#eee0b7'),path('M350 352l12 7 13-7','none','stroke="#b5a584" stroke-width="2"')]
# leafy plant and pot
b += [rect(214,422,46,29,'#a16c4c'),rect(209,418,56,10,'#c09265'),path('M233 423v-50h9v50ZM234 400h-18v-8h-12v-19h11v9h19ZM242 390v-18h12v-13h15v19h-11v12Z','#58876a'),rect(220,362,12,23,'#709c75')]
# door mat and bottom doorway
b += [rect(458,505,76,35,'#87765a'),rect(463,510,66,25,'#b9a076'),rect(473,515,46,3,'#987e59'),rect(473,525,46,3,'#987e59'),rect(454,540,84,9,'#e0cb9b')]
P.joinpath('indoor.svg').write_text(svg(''.join(b)))
# Brand icon: original SVG rendering of the Pokeball motif.
P.joinpath('pokeball.svg').write_text(svg('<circle cx="16" cy="16" r="14" fill="#f1eddc" stroke="#2c4b43" stroke-width="3"/><path d="M2 16a14 14 0 0 1 28 0Z" fill="#cf735b"/><path d="M2 16h28" stroke="#2c4b43" stroke-width="3"/><circle cx="16" cy="16" r="5" fill="#f1eddc" stroke="#2c4b43" stroke-width="3"/>',32,32))
print('Created SVG maps, sprites, and local pixel font.')
