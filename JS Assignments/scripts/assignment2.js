
function submit()
{
    count=0;
    flag=0;
    var range;
    const subjects=[];
    let fname=document.getElementsByName('fname')[0].value
    let lname=document.getElementsByName('lname')[0].value
    let email=document.getElementsByName('email')[0].value
    let phone=document.getElementsByName('phone')[0].value
    let course=document.getElementsByName('course')[0].value
    let address=document.getElementsByTagName('textarea')[0].value
    let sub=document.getElementsByName('sub')
    let date=document.getElementsByName('date')[0].value    
    atpos=email.indexOf('@');
    dotpos=email.lastIndexOf('.');
    if(fname==''|| fname.length<3 || fname.length>10)
    document.getElementsByTagName('span')[0].style.display='inline'
    else
    {
        for(let x of fname)
        {
            if(!((x>='A'&&x<='Z')||(x>='a'&&x<='z')))
            {
                document.getElementsByTagName('span')[0].style.display='inline'
                break; 
            }
        }
        document.getElementsByTagName('span')[0].style.display='none'
    }
    if(lname==''|| lname.length<3 || lname.length>10)
    document.getElementsByTagName('span')[1].style.display='inline'
    else
    {
        for(let x of lname)
        {
            if(!((x>='A'&&x<='Z')||(x>='a'&&x<='z')))
            {
                document.getElementsByTagName('span')[1].style.display='inline'
                break; 
            }
        }
        document.getElementsByTagName('span')[1].style.display='none'
    }   
    if(email==''|| email.length<6 || email.length>120 || atpos<1 || dotpos-atpos<2)
    document.getElementsByTagName('span')[2].style.display='inline'
    else
    document.getElementsByTagName('span')[2].style.display='none'
    if(phone=='' || phone.startsWith("+91")==false || phone.length!=15)
    document.getElementsByTagName('span')[3].style.display='inline'
    else
    {
        for(var j=3;j<phone.length;j++)
        {
            // if((j+1)%4==0)
            if(j==3 || j==9)
            {
                if(phone[j]!='-')
                {
                    document.getElementsByTagName('span')[3].style.display='inline'
                    break;
                }    
            }
            else
            {
                if(!(phone.charCodeAt(j)>=48 && phone.charCodeAt(j)<=57))
                {
                    document.getElementsByTagName('span')[3].style.display='inline'
                    break;
                }
            }
        }
        if(j==phone.length)
        document.getElementsByTagName('span')[3].style.display='none'
    }
    if(address=='' || address.length<6 || address.length>500)
    document.getElementsByTagName('span')[4].style.display='inline'
    else
    document.getElementsByTagName('span')[4].style.display='none'
    if(date=='' || date.length!=10)
    document.getElementsByTagName('span')[6].style.display='inline'
    else
    {
        let d,m,y;
        for(var i=0;i<date.length;i++)
        {
            if(!(date.indexOf('-')==2 && date.lastIndexOf('-')==5))
            {
                document.getElementsByTagName('span')[6].style.display='inline'
                break;
            }        
            else
            {
                 d=Number(date.slice(0,2));
                 m=Number(date.slice(3,5));
                 y=Number(date.slice(6,10));
                if(isNaN(d)==true || isNaN(m)==true || isNaN(y)==true)
                {
                    document.getElementsByTagName('span')[6].style.display='inline'
                    break;
                }
                else
                {
                    if((y>=1970 && y<=2100) && (m>=1 && m<=12))
                    {
                        switch(m)
                        {
                            case 1:
                            case 3:
                            case 5:
                            case 7:
                            case 8:
                            case 10:
                            case 12:
                            range=31;
                            break;
                            case 4:
                            case 6:
                            case 9:
                            case 11:
                            range=30;
                            break;
                            case 2:
                            if(y%4==0)
                            range=29;
                            else
                            range=28;
                            break;              
                        }
                        if(!(d>=1 && d<=range))
                        {
                            document.getElementsByTagName('span')[6].style.display='inline'
                            break;
                        }
                    }
                    else
                    {
                    document.getElementsByTagName('span')[6].style.display='inline'
                    break;
                    }
                }
            }
        }   
        if(i==date.length)
        document.getElementsByTagName('span')[6].style.display='none'     
    }
    len=sub.length
    for(var i=0;i<len;i++)
    {
        if(sub[i].checked)
        {
           subjects[count]=sub[i].value
           count++;
        }       
    }
    if(count<2)
    document.getElementsByTagName('span')[5].style.display='inline'
    else
    document.getElementsByTagName('span')[5].style.display='none'    
    for(let i=0;i<7;i++)
    {
        if(document.getElementsByTagName('span')[i].style.display=='inline')
        flag=1;
    }    
   if(flag==1)
    fname=lname=email=phone=address=course=subjects=date="";
   else
   ;
    document.getElementsByClassName('abc')[0].innerHTML=fname
    document.getElementsByClassName('abc')[1].innerHTML=lname
    document.getElementsByClassName('abc')[2].innerHTML=email
    document.getElementsByClassName('abc')[3].innerHTML=phone
    document.getElementsByClassName('abc')[4].innerHTML=address
    document.getElementsByClassName('abc')[5].innerHTML=course
    document.getElementsByClassName('abc')[6].innerHTML=subjects
    document.getElementsByClassName('abc')[7].innerHTML=date
}