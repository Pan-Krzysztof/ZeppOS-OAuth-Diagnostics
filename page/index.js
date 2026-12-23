// Zegarek wskazuje miejsce uruchamiania prób na telefonie.
import { createWidget, widget, align } from '@zos/ui'
Page({
  build() {
    const linie = ['OAuth Diagnostics','W Zepp na telefonie','otwórz ustawienia aplikacji.','Open app settings','in Zepp on your phone.']
    linie.forEach((text,i) => createWidget(widget.TEXT,{
      x:40,y:88+60*i,w:400,h:52,text,align_h:align.CENTER_H,align_v:align.CENTER_V,
      text_size:i===0 ? 32 : 25,color:i===0 ? 0xffd700 : 0xffffff
    }))
  }
})
