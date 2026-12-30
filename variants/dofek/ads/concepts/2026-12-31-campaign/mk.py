import sys,json,time;sys.path.insert(0,'..')
from meta import get,post
from urllib.parse import quote
from concurrent.futures import ThreadPoolExecutor
A='act_1947808895332497';J=lambda x:json.dumps(x,ensure_ascii=False);u=json.load(open('up.json'));dof=json.load(open('../dof.json'))
def ok(r,w):
    if 'id' not in r: raise SystemExit(f'FAIL {w} {r}')
    print(w,r['id']);return r['id']
for i in range(5):
    q=[get(u[f'{v}-{p}.mp4'],fields='status').get('status',{}).get('video_status') for v in('kitchen','dog') for p in('feed','story')]
    print(q)
    if q==['ready']*4:break
    time.sleep(8)
src=get('120255832373530523',fields='targeting,attribution_spec')
assert src['targeting']['publisher_platforms']==['facebook','instagram']
c=ok(post(A+'/campaigns',name='DOFEK · ברך מדברת + 3 תמונות · רכישה · 31.12',objective='OUTCOME_SALES',status='PAUSED',special_ad_categories='[]',buying_type='AUCTION',is_adset_budget_sharing_enabled='false'),'campaign')
s=ok(post(A+'/adsets',name='ישראל · כל הגילים · עברית',campaign_id=c,daily_budget=8000,billing_event='IMPRESSIONS',optimization_goal='OFFSITE_CONVERSIONS',bid_strategy='LOWEST_COST_WITHOUT_CAP',promoted_object=J({"pixel_id":"1063551259717066","custom_event_type":"PURCHASE"}),targeting=J(src['targeting']),attribution_spec=J(src['attribution_spec']),start_time='2026-12-31T07:45:00+0200',status='ACTIVE'),'adset')
json.dump({'c':c,'s':s},open('ids.json','w'))
tail='\n\nמשלוח חינם עד הבית. בוחרים צבע ומידה באתר.'
ads=[('31-knee-kitchen','kitchen','אם הברך שלכם הייתה יכולה לדבר, מה היא הייתה מבקשת?\n\nבתומך הברך של DOFEK יש גלגלת בצד: לובשים, מסובבים, והשרוכים מתהדקים סביב הברך. מהדק מדי? מסובבים בחזרה.'+tail,'הברך שלך מבקשת תמיכה'),
('31-knee-dog','dog','הכלב כבר ליד הדלת. סיבוב אחד של הגלגלת, ויוצאים.\n\nתומך הברך של DOFEK מתהדק ביד אחת, עם שרוכים בצד וכרית מאווררת סביב הברך. בלי סקוץ\' ובלי רצועות.'+tail,'סיבוב אחד ויוצאים'),
('31-info-layers','img1','תומך ברך עם גלגלת: מסובבים כדי להדק, ומסובבים בחזרה כדי לשחרר.\n\nתמיכה משני צדי הברך, בד נושם וכרית מאווררת. להליכה, לעבודה ולאימון.'+tail,'תומך ברך עם גלגלת'),
('31-info-arrows','img2','לא צריך להוריד את התומך כדי לכוון אותו.\n\nיושבים? משחררים קצת. עולים במדרגות? מהדקים. הכול בגלגלת אחת בצד, ביד אחת.'+tail,'מכוונים ביד אחת'),
('31-info-clean','img3','יציבות וביטחון בתנועה, עם גלגלת שמכוונים לפי מה שנוח לכם.\n\nתומך אחד מתאים לברך ימין או שמאל, ויש גם חבילת זוג.'+tail,'יציבות וביטחון בכל צעד')]
base='https://dofek.shop/products/'+quote('מגן-ברך-dofek-תמיכה-ויציבות-בכל-צעד')
rules=lambda k:[{'customization_spec':{'publisher_platforms':['facebook','instagram'],'facebook_positions':['story','facebook_reels'],'instagram_positions':['story','reels']},k:{'name':'story'},'priority':1},{'customization_spec':{'age_max':65,'age_min':13},k:{'name':'feed'},'priority':2}]
def mk(a):
    n,k,t,h=a;vid=k in('kitchen','dog')
    f={'bodies':[{'text':t}],'titles':[{'text':h}],'descriptions':[{'text':'משלוח חינם עד הבית'}],'link_urls':[{'website_url':f'{base}?utm_source=facebook&utm_medium=paid&utm_campaign=knee-3112&utm_content={n}'}],'call_to_action_types':['SHOP_NOW'],'optimization_type':'PLACEMENT'}
    if vid:f.update(videos=[{'video_id':u[f'{k}-{p}.mp4'],'thumbnail_hash':u[f'th-{k}-{p}.jpg'],'adlabels':[{'name':p}]} for p in('feed','story')],ad_formats=['SINGLE_VIDEO'],asset_customization_rules=rules('video_label'))
    else:f.update(images=[{'hash':u[f'{k}-{p}.jpg'],'adlabels':[{'name':p}]} for p in('feed','story')],ad_formats=['SINGLE_IMAGE'],asset_customization_rules=rules('image_label'))
    r=post(A+'/adcreatives',name='cr-'+n,object_story_spec=J({'page_id':'1222428377629646','instagram_user_id':'17841431042560975'}),asset_feed_spec=J(f),degrees_of_freedom_spec=J(dof))
    if 'id' not in r:return n,r
    return n,post(A+'/ads',name=n,adset_id=s,creative=J({'creative_id':r['id']}),status='ACTIVE')
with ThreadPoolExecutor(5) as x:
    for r in x.map(mk,ads):print(r)
