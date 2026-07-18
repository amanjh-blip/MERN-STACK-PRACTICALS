function App()
{
const maths = 85;
const sci = 90;
function calculate(mark1, mark2){return mark1 + mark2; }
return(
<div>
<h1>Students Marks</h1>
<p>Mathematics Marks : {maths}</p>
<p>Science Marks : {sci}</p>
<hr/>

<h2>Status : { calculate(maths,sci)}</h2>
<h3>{"Akash Negi T028"}</h3>
</div>
);
}
export default App