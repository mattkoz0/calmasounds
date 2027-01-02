import pandas as pd,sys,openpyxl
from pathlib import Path
p=Path(sys.argv[1]);d=Path(__file__).parent
def read(n):return pd.read_csv(p/(n+'.csv'),keep_default_na=False)
g=read('top_ctr')
s=[]
for name,click,session,store,install,activate,ret,pro in [('Conservative',g.gap.sum()*.25,.8,.05,.15,.5,.1,.005),('Base',g.gap.sum()*.70,.9,.12,.25,.65,.2,.015),('Optimistic',g.rank_only.sum(),.95,.2,.35,.8,.3,.03)]:
 clicks=click*30/28;ses=clicks*session;ex=ses*store;ins=ex*install;act=ins*activate;buy=act*pro
 s.append(dict(scenario=name,clicks=clicks,sessions=ses,exits=ex,installs=ins,activated=act,D7=act*ret,PRO=buy,USD_proxy=10*buy+(act-buy)*.01,session_rate=session,exit_rate=store,install_rate=install,activation_rate=activate,D7_rate=ret,PRO_rate=pro))
t=pd.DataFrame(s);t.to_csv(p/'scenarios.csv',index=False);print(t.round(5).to_string(index=False))
files='implementation_backlog trends scenarios top50 top_install top_pro top_ctr top_urls reviewed_zero top_links proposed_titles_descriptions keyword_url_mapping content_gap international_performance mobile_country mobile_platform mobile_paired mobile_website181 intent segments curves page_gaps keyword_opportunities query_page_performance zero_mention_keywords matches28 ctr_gaps cannibalization inspection_join repeat_inspection url_inventory internal_link_opportunities technical_issues language_redirects content_quality lab_results tracking_check render_sample media_probes http_probes internal_edges all_keywords cluster_summary ngrams query_change28 page_change28 query_change90 page_change90 deploys dates'.split()
book=p/'Calma_Audyt_2027-01-02.xlsx'
with pd.ExcelWriter(book,engine='xlsxwriter',engine_kwargs={'options':{'strings_to_urls':False,'strings_to_formulas':False}}) as w:
 b=w.book;head=b.add_format(dict(bold=True,bg_color='#133352',font_color='white',valign='vcenter'))
 pct=b.add_format({'num_format':'0.00%'});number=b.add_format({'num_format':'0.0000'})
 index=b.add_worksheet('Start');index.set_column(0,0,38);index.set_column(1,1,92);index.freeze_panes(3,0)
 index.merge_range('A1:B1','CALMA    /    Audyt SEO i pozyskania użytkowników    •    02.01.2027    •    wewnętrzne',head);index.set_row(0,32)
 index.write(1,0,'GSC WEB 04–31.12.2026');index.write(1,1,'444 kliknięcia   •   29 046 wyświetleń   •   87 kliknięć jawnych   •   instalacje SEO nieustalone')
 index.write_row(2,0,['Przejdź do arkusza','Liczba rekordów i źródło. 0 oznacza historię, minus poprzednie okno.'],head)
 for i,k in enumerate(files):
  f=p/(k+'.csv')
  if not f.exists():f=d/f.name
  a=pd.read_csv(f,keep_default_na=False)
  a.to_excel(w,sheet_name=k,index=False);sh=w.sheets[k];sh.freeze_panes(1,1);sh.set_row(0,30)
  sh.autofilter(0,0,len(a),len(a.columns)-1);sh.set_zoom(85);sh.set_tab_color('#009688' if i<14 else '#336699')
  for j,col in enumerate(a):
   sh.write(0,j,col,head)
   fmt=pct if col.lower() in ['ctr','expected_ctr','smoothed','clicks_share','impressions_share'] or col.endswith('_rate') else number if a[col].dtype.kind=='f' else None
   sh.set_column(j,j,min(65,max(14,len(col)+4,int(a[col].astype(str).str.len().quantile(.88))+2)),fmt)
   if col in ['score','business','impressions','gap','confidence']:sh.conditional_format(1,j,len(a),j,{'type':'data_bar','bar_color':'#83D5C2'})
  index.write_url(i+3,0,"internal:'"+k+"'!A1",string=k)
  index.write(i+3,1,str(len(a))+'   /   '+('analiza prywatna' if f.parent==p else 'dokumentacja')+'   /   '+f.name)
 index.autofilter(2,0,2+len(files),1)
wb=openpyxl.load_workbook(book,read_only=True)
assert len(wb.sheetnames)==len(files)+1 and wb['query_page_performance'].max_row==len(read('0_query_page'))+1
print(len(wb.sheetnames),book.stat().st_size)
wb.close()
