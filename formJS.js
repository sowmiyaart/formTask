function Registration(){
    // heading tag
    let heading=document.createElement("h1");
    heading.innerText=" Please fill out the Form below !!!";

    // for name
    let div1=document.createElement("div");
    div1.setAttribute("id","form");
    let label1=document.createElement("label");
    label1.innerText="Name:";
    let input1=document.createElement("input");
    input1.setAttribute("type","text");

    // for age
    let div2=document.createElement("div");
    let label2=document.createElement("label");
    label2.innerText="Age:";
    let input2=document.createElement("input");
    input2.setAttribute("type","number");

    // for email
    let div3=document.createElement("div");
    let label3=document.createElement("label");
    label3.innerText="Email:";
    let input3=document.createElement("input");
    input3.setAttribute("type","email");

    let submit=document.createElement("button");
    submit.innerText="Print Details";
    //document.body.append(heading);
    div1.append(label1,input1);
    //document.body.append(div1);
    //document.body.append(document.createElement("br"));
    div2.append(label2,input2);
    //document.body.append(div2);
    //document.body.append(document.createElement("br"));
    div3.append(label3,input3);
    //document.body.append(div3);
    //document.body.append(document.createElement("br"));
    document.body.append(heading,div1,div2,div3,document.createElement("br"),submit);

    // for printing details
    let print=submit.addEventListener("click",()=>{
        let name=input1.value;
        let age=input2.value;
        let email=input3.value;
        let details=`Details of a Person\nName: ${name}\nAge: ${age}\nEmail: ${email}`;
        let dis=document.createElement("h1");
        dis.innerText=details;
        document.body.append(dis);
    })
}