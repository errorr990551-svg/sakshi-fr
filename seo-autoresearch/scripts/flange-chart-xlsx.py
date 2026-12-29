"""Writes the free Excel flange chart. Called by flange-downloads.mjs, which sends the rows as JSON on stdin.
Formulas are saved without values: open and save the file once in LibreOffice or Excel so previews show the finder."""
import json
import sys
from openpyxl import Workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter as col
from openpyxl.worksheet.datavalidation import DataValidation

D = json.load(sys.stdin)
F = lambda **k: Font(name='Arial', size=k.pop('size', 10), **k)
HEAD, IN, NAME = PatternFill('solid', fgColor='1A1E27'), PatternFill('solid', fgColor='FFF2CC'), PatternFill('solid', fgColor='F3F4F6')
thin = Side(style='thin', color='D1D5DB')
BOX = Border(left=thin, right=thin, top=thin, bottom=thin)
wb = Workbook()
find, data, bolts, lists = wb.active, wb.create_sheet('All sizes'), wb.create_sheet('Bolts and torque'), wb.create_sheet('Lists')
find.title = 'Finder'


def put(ws, r, c, v, font=None, fmt=None, fill=None, align='center', wrap=False, box=True):
    x = ws.cell(r, c, v)
    x.font = font or F()
    x.alignment = Alignment(horizontal=align, vertical='center', wrap_text=wrap)
    if fmt: x.number_format = fmt
    if fill: x.fill = fill
    if box: x.border = BOX
    return x


def header(ws, r, names, height=45):
    for i, n in enumerate(names, 1): put(ws, r, i, n, F(bold=True, color='FFFFFF'), fill=HEAD, wrap=True)
    ws.row_dimensions[r].height = height


# --- All sizes: one row per flange, with a key for the finder in the last column
COLS = ['Standard', 'Class', 'Size (inch)', 'DN / NB', 'Outside dia., mm', 'Thickness weld neck, mm', 'Thickness blind, mm', 'Raised face dia., mm', 'Bolt circle (PCD), mm', 'Bolts per flange',
        'Bolt hole, mm', 'Bolt (inch)', 'Stud length raised face, mm', 'Stud length ring joint, mm', 'Machine bolt length, mm', 'Hub length weld neck, mm', 'Hub length slip-on, mm',
        'Weld neck, kg', 'Slip-on, kg', 'Blind, kg', 'Studs and nuts per joint, kg']
FMT = {6: '0.0', 7: '0.0', 8: '0.0', 9: '0.0', 11: '0.0'}
header(data, 1, COLS + ['Key for the finder'])
for i, r in enumerate(D['rows'], 2):
    large = 'B16.47' in r[0]
    for j, v in enumerate(r, 1):
        fmt = FMT.get(j) or ('@' if j in (3, 12) else ('#,##0' if large or (v or 0) >= 100 else '0.0') if j >= 18 else None)
        put(data, i, j, '–' if v is None else v, F(bold=j == 3), fmt, NAME if j <= 4 else None)
    put(data, i, 22, f'{r[0]}, Class {r[1]}|{r[2]}', F(color='6B7280', size=9), align='left')
last = len(D['rows']) + 1
data.freeze_panes = 'E2'
data.auto_filter.ref = f'A1:{col(22)}{last}'
for j, w in enumerate([24, 8, 9, 8] + [11.5] * 17 + [36], 1): data.column_dimensions[col(j)].width = w

# --- Lists for the drop-downs
tables = list(dict.fromkeys(f'{r[0]}, Class {r[1]}' for r in D['rows']))
for j, (name, vals) in enumerate((('Standard and class', tables), ('Size (inch)', D['sizes']), ('Material', [m for m, _ in D['materials']]), ('Density, kg/dm³', [d for _, d in D['materials']])), 1):
    put(lists, 1, j, name, F(bold=True, color='FFFFFF'), fill=HEAD)
    for i, v in enumerate(vals, 2): put(lists, i, j, v, fmt='@' if j == 2 else '0.00' if j == 4 else None, align='left')
for c, w in zip('ABCD', (34, 14, 28, 18)): lists.column_dimensions[c].width = w

# --- Finder
put(find, 1, 1, 'ASME B16.5 and B16.47 flange chart', F(bold=True, size=16), align='left', box=False)
put(find, 2, 1, f'Choose the four yellow cells. All sizes in mm, bolts in inches, weights in kg. {D["edition"]}, free to use.', F(color='4B5563'), align='left', box=False)
for i, (n, v) in enumerate((('Standard and class', 'ASME B16.5, Class 150'), ('Size (inch)', '4'), ('Quantity of flanges', 10), ('Material', D['materials'][0][0])), 4):
    put(find, i, 1, n, F(bold=True), fill=NAME, align='left')
    put(find, i, 2, v, F(bold=True, color='0000FF'), '@' if i == 5 else None, IN)
for cell, ref in (('B4', f'Lists!$A$2:$A${len(tables) + 1}'), ('B5', f'Lists!$B$2:$B${len(D["sizes"]) + 1}'), ('B7', f'Lists!$C$2:$C${len(D["materials"]) + 1}')):
    dv = DataValidation(type='list', formula1=f'={ref}', allow_blank=False, showErrorMessage=True, error='Please choose a value from the list.')
    find.add_data_validation(dv); dv.add(cell)
dv = DataValidation(type='whole', operator='greaterThan', formula1='0', showErrorMessage=True, error='Please enter a whole number above 0.')
find.add_data_validation(dv); dv.add('B6')
pick = lambda j: f"INDEX('All sizes'!${col(j)}$2:${col(j)}${last},MATCH($B$4&\"|\"&$B$5,'All sizes'!$V$2:$V${last},0))"
put(find, 9, 1, 'Result', F(bold=True, color='FFFFFF'), fill=HEAD, align='left')
put(find, 9, 2, 'One flange', F(bold=True, color='FFFFFF'), fill=HEAD)
put(find, 9, 3, 'Whole quantity', F(bold=True, color='FFFFFF'), fill=HEAD)
row = 10
for j in range(4, 22):
    put(find, row, 1, COLS[j - 1] + (', chosen material' if 18 <= j <= 20 else ', steel' if j == 21 else ''), F(), fill=NAME, align='left')
    fmt = '0.0' if j in FMT or j >= 18 else '@' if j == 12 else '0'
    if 18 <= j <= 20:
        f = f'INDEX(Lists!$D$2:$D${len(D["materials"]) + 1},MATCH($B$7,Lists!$C$2:$C${len(D["materials"]) + 1},0))/Lists!$D$2'
        put(find, row, 2, f'=IFERROR(IF(ISNUMBER({pick(j)}),{pick(j)}*{f},"–"),"not in the standard")', F(bold=True), '#,##0.0')
        put(find, row, 3, f'=IF(ISNUMBER(B{row}),B{row}*$B$6,"–")', F(bold=True), '#,##0')
    else:
        put(find, row, 2, f'=IFERROR({pick(j)},"not in the standard")', F(bold=True), 'General' if j == 12 else fmt)
        put(find, row, 3, None)
    row += 1
notes = [
    'Thickness and hub length do not include the raised face (1.5 mm in Class 150 and 300, 6.4 mm in Class 400 and higher, ASME B16.5).',
    'Weights are our own calculation from the minimum sizes, 7,850 kg/m³ for carbon steel, bolt holes taken out. Real flanges usually weigh a little more.',
    'Weld neck bore: Standard wall pipe in Class 150 and 300, Schedule 80 in Class 400 to 900, Schedule 160 in Class 1500 and 2500, 12.7 mm wall from 26 inch.',
    'Studs and nuts per joint: two flanges make one joint. Stud lengths are for one gasket; add the thickness of a spacer or spectacle blind and one more gasket.',
    'A dash means that the standard or the source has no such value.',
    'Sources: sizes as published by Wermac (wermac.org) and the Engineering ToolBox, checked row by row; Series A also against MSS SP-44 (2010).',
    'If a drawing or the standard itself says something else, that comes first.',
]
row += 1
put(find, row, 1, 'Notes', F(bold=True), align='left', box=False)
for n in notes:
    row += 1
    find.merge_cells(start_row=row, start_column=1, end_row=row, end_column=6)
    put(find, row, 1, n, F(size=9, color='374151'), align='left', wrap=True, box=False).alignment = Alignment(wrap_text=True, vertical='top')
    find.row_dimensions[row].height = 26
row += 2
x = put(find, row, 1, 'Online version with drawings: steelmanufacturer.in/flange-dimension-chart/', F(color='0563C1', underline='single'), align='left', box=False); x.hyperlink = f'{D["site"]}/flange-dimension-chart/'
x = put(find, row + 1, 1, 'Quotation for flanges and bolts: info@steelmanufacturer.in', F(color='0563C1', underline='single'), align='left', box=False); x.hyperlink = 'mailto:info@steelmanufacturer.in'
for c, w in zip('ABCDEF', (44, 32, 18, 12, 12, 12)): find.column_dimensions[c].width = w

# --- Bolts and torque
header(bolts, 1, ['Bolt (inch)', 'Diameter, mm', 'Bolt hole, mm', 'Threads per inch', 'Spanner for heavy hex nut, mm', 'B7 step 1 (30 %), Nm', 'B7 step 2 (70 %), Nm', 'B7 final, Nm', 'B8 Class 2 final, Nm'])
for i, r in enumerate(D['bolts'], 2):
    for j, v in enumerate(r, 1): put(bolts, i, j, '–' if v is None else v if j == 1 else float(v), F(bold=j == 1), '@' if j == 1 else '0.0' if j in (2, 3) else '#,##0', NAME if j == 1 else None)
i += 2
for n in ('Torque for ASTM A193 B7 and stainless B8 Class 2 studs, lubricated (nut factor K = 0.16), 50 % of yield strength, spiral wound gasket with graphite or PTFE filler.',
          'The value of the gasket maker or the procedure of the plant comes first. Source: Wermac flange bolt torque tables, recalculated with T = K × d × F.'):
    bolts.merge_cells(start_row=i, start_column=1, end_row=i, end_column=9)
    put(bolts, i, 1, n, F(size=9, color='374151'), align='left', wrap=True, box=False); bolts.row_dimensions[i].height = 28; i += 1
for j in range(1, 10): bolts.column_dimensions[col(j)].width = 14
bolts.freeze_panes = 'B2'

for ws, land in ((find, False), (data, True), (bolts, True), (lists, False)):
    ws.sheet_view.showGridLines = False
    ws.page_setup.paperSize, ws.page_setup.orientation = 9, 'landscape' if land else 'portrait'
    ws.page_setup.fitToWidth, ws.page_setup.fitToHeight, ws.sheet_properties.pageSetUpPr.fitToPage = 1, 0, True
data.print_title_rows = '1:1'
wb.properties.title, wb.properties.creator = 'ASME B16.5 and B16.47 flange chart', 'Sakshi Forge, steelmanufacturer.in'
wb.save(sys.argv[1])
print('xlsx rows', len(D['rows']))
