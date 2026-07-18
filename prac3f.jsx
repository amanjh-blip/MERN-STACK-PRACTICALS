function App()
{
const currentDate =new Date();
return(

<div>
<h1>Current Date and Time</h1>
<hr/>
<h2>Date : {currentDate.toLocaleDateString()}</h2>
<h3>Time : {currentDate.toLocaleTimeString()}</h3>

</div>
);
}

export default App