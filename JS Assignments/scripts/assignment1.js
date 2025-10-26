function sub() {
        var fname=document.getElementById('fname').value
        var lname=document.getElementById('lname').value
        alert('Your fullname is '+fname+' '+lname)
        document.getElementsByTagName('p')[1].innerHTML=fname+" "+lname
    }
    function draw()
    {
        document.getElementById("sub").innerHTML='SUBMIT<small>&lt;&lt;</small>'
    }
    function remove()
    {
        document.getElementById("sub").innerHTML='SUBMIT'
    }
    function calc(element)
    {
        let a=document.getElementById('first').value
        let b=document.getElementById('second').value
        let c
        switch(element.value)
        {
            case "ADD": 
            c=Number(a)+Number(b);
            break;
            case "SUBTRACT":
            c=a-b;
            break;
            case "MULTIPLY":
            c=a*b;
            break;
            case "DIVIDE":
            c=a/b;
            break;
        }
        document.getElementsByTagName('p')[2].innerHTML=c
    }