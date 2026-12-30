const fs=require('node:fs')
const root='ios/App/App/'
const patch=(p,key,anchor,text)=>{
 const src=fs.readFileSync(p,'utf8')
 if(src.includes(key))return
 if(!src.includes(anchor))throw Error('Missing '+anchor)
 fs.writeFileSync(p,src.replace(anchor,text+'\n'+anchor))
}
patch(root+'Info.plist','NSCameraUsageDescription','</dict>','<key>NSCameraUsageDescription</key><string>Aparat służy do skanowania kodów produktów.</string>')
const path='ios/App/App.xcodeproj/project.pbxproj'
const ref='BB49D3141210100000001040',res='BB49D3141210100000001041'
patch(path,ref+' =','/* End PBXFileReference section */',ref+' = {isa = PBXFileReference; lastKnownFileType = text.xml; path = PrivacyInfo.xcprivacy; sourceTree = "<group>"; };')
patch(path,res+' =','/* End PBXBuildFile section */',res+' = {isa = PBXBuildFile; fileRef = '+ref+'; };')
patch(path,ref+',','504EC30E1FED79650016851F /* Assets.xcassets */,',ref+',')
patch(path,res+',','504EC30F1FED79650016851F /* Assets.xcassets in Resources */,',res+',')
fs.copyFileSync('PrivacyInfo.xcprivacy',root+'PrivacyInfo.xcprivacy')
if(!fs.readFileSync(root+'public/app.js').equals(fs.readFileSync('../GRIZZLY-07/app.js')))throw Error('Outdated app')
for(const id of ['Haptics','Share','Filesystem','LocalNotifications']){
 if(!JSON.parse(fs.readFileSync(root+'capacitor.config.json')).packageClassList.includes(id+'Plugin'))throw Error(id)
}
console.log('iOS assets, camera description, manifest and plugin registration PASS')
