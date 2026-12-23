// Ekran informacyjny. Test odbywa się na telefonie.
import { createWidget, widget, align } from '@zos/ui'
Page({
  build() {
    const linie = ['Test OAuth', 'Na telefonie otwórz', 'ustawienia Test OAuth', 'w aplikacji Zepp.', 'Nie loguj się.']
    linie.forEach((text, i) => createWidget(widget.TEXT, {
      x: 54, y: 82 + 62 * i, w: 372, h: 54, text,
      align_h: align.CENTER_H, align_v: align.CENTER_V,
      text_size: i === 0 ? 34 : 26, color: i === 0 || i === 4 ? 0xffd700 : 0xffffff
    }))
  }
})
