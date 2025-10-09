const getStoredApp=()=>{
    const storedAppStr = localStorage.getItem("InstalledApp");
    if(storedAppStr){
        const storedAppData = JSON.parse(storedAppStr)
        return storedAppData

    }
    else{
        return []
    }
}

const addToStoredDb=(id)=>{
    const storedAppData = getStoredApp();
    if(storedAppData.includes(id)){
        alert(" app already installed")
        return
    }
    else{
        storedAppData.push(id);
        const data = JSON.stringify(storedAppData)
        localStorage.setItem("InstalledApp",data)
        alert("Successfully installed app")
        return
    }

}
export {addToStoredDb,getStoredApp}