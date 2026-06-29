import useNotifications from "../hooks/useNotifications";
import NotificationCard from "../components/NotificationCard";

const weight = {
    Placement:3,
    Result:2,
    Event:1
};

function PriorityNotifications(){

const {notifications,loading,error}=useNotifications();

const readNotifications=JSON.parse(
localStorage.getItem("readNotifications")
)||[];

const priorityNotifications=[...notifications]

.filter(n=>!readNotifications.includes(n.id))

.sort((a,b)=>{

if(weight[b.type]!==weight[a.type])

return weight[b.type]-weight[a.type];

return new Date(b.timestamp)-new Date(a.timestamp);

})

.slice(0,10);

if(loading) return <h2>Loading...</h2>;

if(error) return <h2>{error}</h2>;

return(

<div>

<h2>Priority Notifications</h2>

{

priorityNotifications.map(notification=>(

<NotificationCard

key={notification.id}

notification={notification}

/>

))

}

</div>

);

}

export default PriorityNotifications;