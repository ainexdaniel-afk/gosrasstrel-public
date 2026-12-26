from PIL import Image
ims=[Image.open(f'dist/icon-{s}.png').convert('RGBA') for s in (16,32,48)]
ims[2].save('dist/favicon.ico',sizes=[(16,16),(32,32),(48,48)],append_images=ims[:2])
print('ico', Image.open('dist/favicon.ico').ico.sizes())
