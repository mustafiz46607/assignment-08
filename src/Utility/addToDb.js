import { toast } from "react-toastify";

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
        // alert(" app already installed")
        return
    }
    else{
        storedAppData.push(id);
        const data = JSON.stringify(storedAppData)
        localStorage.setItem("InstalledApp",data)
        toast("Successfully installed app")
        return
    }

}

const removeFromStoredDb = (id) => {
    const storedAppData = getStoredApp();
    const numericId = Number(id); 
    const updatedApps = storedAppData.filter(appId => parseInt(appId) !== numericId);
    localStorage.setItem("InstalledApp", JSON.stringify(updatedApps));
    toast("Successfully remove app")
};
export {addToStoredDb,getStoredApp,removeFromStoredDb}