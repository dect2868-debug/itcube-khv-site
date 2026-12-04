# -*- coding: utf-8 -*-
"""Валидация: выходы элементов за границы слайда + число слайдов."""
import sys, glob, os
sys.stdout.reconfigure(encoding='utf-8')
from pptx import Presentation

TOL = 9144  # ~0.01" допуск
total_bad = 0
for path in sorted(glob.glob('Презентация_*.pptx')):
    prs = Presentation(path)
    W, H = prs.slide_width, prs.slide_height
    bad = []
    for i, s in enumerate(prs.slides, 1):
        for sh in s.shapes:
            if sh.left is None:
                continue
            if (sh.left < -TOL or sh.top < -TOL or
                    sh.left + (sh.width or 0) > W + TOL or
                    sh.top + (sh.height or 0) > H + TOL):
                bad.append((i, sh.shape_type, sh.name,
                            round(sh.left / 914400, 2), round(sh.top / 914400, 2),
                            round((sh.left + (sh.width or 0)) / 914400, 2),
                            round((sh.top + (sh.height or 0)) / 914400, 2)))
    total_bad += len(bad)
    print(f'{os.path.basename(path)}: слайдов {len(prs.slides._sldIdLst)}, выходов {len(bad)}')
    for b in bad[:8]:
        print('   ', b)

# проверка обновлённого слайда бизнес-модели
p2 = Presentation('Презентация_2_Менеджер_CodeBreakers.pptx')
found = False
for s in p2.slides:
    txt = ' '.join(sh.text for sh in s.shapes if sh.has_text_frame)
    if 'Бизнес-модель' in txt:
        found = True
        print('Слайд бизнес-модели найден, текста на слайде:', len(txt))
print('бизнес-модель в менеджере:', found)
print('ИТОГО выходов:', total_bad)
