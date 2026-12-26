# Prints the QR matrix for the site address as JS, pasted into dist/ticket.js (QR const).
import qrcode,sys
url=sys.argv[1] if len(sys.argv)>1 else 'https://gosrasstrel-queue.web.app'
q=qrcode.QRCode(border=0,error_correction=qrcode.constants.ERROR_CORRECT_M);q.add_data(url);q.make(fit=True)
print("const QR='"+'|'.join(''.join('1' if c else '0' for c in r) for r in q.get_matrix())+"';")
