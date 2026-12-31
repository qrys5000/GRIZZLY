import { Capacitor } from '@capacitor/core'
import { Haptics, ImpactStyle } from '@capacitor/haptics'
import { Share } from '@capacitor/share'
import { Filesystem, Directory, Encoding } from '@capacitor/filesystem'
import { LocalNotifications as alerts } from '@capacitor/local-notifications'

if(Capacitor.getPlatform()==='ios' && Capacitor.isNativePlatform()){
 let queue=Promise.resolve()
 const id=34040
 window.grizzlyIOS={
  impact:()=>Haptics.impact({style:ImpactStyle.Light}).catch(()=>{}),
  async share(name,data){
   const file={directory:Directory.Cache,path:Date.now()+'-'+name.replace(/[^a-zA-Z0-9._-]/g,'_')}
   const {uri}=await Filesystem.writeFile({...file,data,encoding:Encoding.UTF8})
   try{await Share.share({files:[uri]})}
   finally{await Filesystem.deleteFile(file).catch(()=>{})}
  },
  async permission(){return (await alerts.requestPermissions()).display==='granted'},
  async weekly(time){
   const id=45001
   if(!time)return alerts.cancel({notifications:[{id}]})
   const [hour,minute]=time.split(':').map(Number)
   await alerts.schedule({notifications:[{id,title:'GRIZZLY',body:'Niedzielny przegląd',schedule:{on:{weekday:1,hour,minute,second:0},repeats:true}}]})
  },
  rest(end){
   queue=queue.catch(()=>{}).then(async()=>{
    await alerts.cancel({notifications:[{id}]})
    if(end>Date.now()+500)await alerts.schedule({notifications:[{id,title:'GRIZZLY',body:'Koniec przerwy',schedule:{at:new Date(end)}}]})
   })
   return queue
  }
 }
}
