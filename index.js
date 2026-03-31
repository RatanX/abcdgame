var totalBtn = document.querySelectorAll(".btn").length

for ( i = 0; i < totalBtn; i++){

document.querySelectorAll(".btn")[i].addEventListener("click", function()
{  var inpt = this.innerHTML;
       funct(inpt);
   
});

}

document.addEventListener("keyup", (event) => {

    funct((event.key).toLowerCase())
});




function funct(para){
   
    switch (para) {
        case "a":
            document.querySelector(".letter").innerHTML = para.toUpperCase();
            document.querySelectorAll(".image")[0].setAttribute("src","Images/"+para+ ".png")
            var sounda = new Audio("sounds/a.mp3")
            sounda.play()
            break;
            
            break;
            case "b":
                document.querySelector(".letter").innerHTML = para.toUpperCase();
                document.querySelectorAll(".image")[0].setAttribute("src","Images/"+para+ ".png")
                var soundb = new Audio("sounds/b.mp3")
                soundb.play()
                break;

                case "c":
                    document.querySelector(".letter").innerHTML = para.toUpperCase();
                    document.querySelectorAll(".image")[0].setAttribute("src","Images/"+para+ ".png")
                    var soundc = new Audio("sounds/c.mp3")
                    soundc.play()
                    break;

                    case "d":
                        document.querySelector(".letter").innerHTML = para.toUpperCase();
                        document.querySelectorAll(".image")[0].setAttribute("src","Images/"+para+ ".png")
                        var soundd = new Audio("sounds/d.mp3")
                        soundd.play()
                        break;

                        case "e":
                        document.querySelector(".letter").innerHTML = para.toUpperCase();
                        document.querySelectorAll(".image")[0].setAttribute("src","Images/"+para+ ".png")
                        var sounde = new Audio("sounds/e.mp3")
                        sounde.play()
                        break;

                        case "f":
                            document.querySelector(".letter").innerHTML = para.toUpperCase();
                            document.querySelectorAll(".image")[0].setAttribute("src","Images/"+para+ ".png")
                            var soundf = new Audio("sounds/f.mp3")
                            soundf.play()
                            break;

                            case "g":
                                document.querySelector(".letter").innerHTML = para.toUpperCase();
                                document.querySelectorAll(".image")[0].setAttribute("src","Images/"+para+ ".png")
                                var soundg = new Audio("sounds/g.mp3")
                                soundg.play()
                                break;

                                case "h":
                                document.querySelector(".letter").innerHTML = para.toUpperCase();
                                document.querySelectorAll(".image")[0].setAttribute("src","Images/"+para+ ".png")
                                var soundh = new Audio("sounds/h.mp3")
                                soundh.play()
                                break;

                                case "i":
                                document.querySelector(".letter").innerHTML = para.toUpperCase();
                                document.querySelectorAll(".image")[0].setAttribute("src","Images/"+para+ ".png")
                                var soundi = new Audio("sounds/i.mp3")
                                soundi.play()
                                break;

                                case "j":
                                document.querySelector(".letter").innerHTML = para.toUpperCase();
                                document.querySelectorAll(".image")[0].setAttribute("src","Images/"+para+ ".png")
                                var soundj = new Audio("sounds/j.mp3")
                                soundj.play()
                                break;

                                case "k":
                                document.querySelector(".letter").innerHTML = para.toUpperCase();
                                document.querySelectorAll(".image")[0].setAttribute("src","Images/"+para+ ".png")
                                var soundk = new Audio("sounds/k.mp3")
                                soundk.play()
                                break;

                                case "l":
                                document.querySelector(".letter").innerHTML = para.toUpperCase();
                                document.querySelectorAll(".image")[0].setAttribute("src","Images/"+para+ ".png")
                                var soundl = new Audio("sounds/l.mp3")
                                soundl.play()
                                break;

                                case "m":
                                document.querySelector(".letter").innerHTML = para.toUpperCase();
                                document.querySelectorAll(".image")[0].setAttribute("src","Images/"+para+ ".png")
                                var soundm = new Audio("sounds/m.mp3")
                                soundm.play()
                                break;

                                case "n":
                                document.querySelector(".letter").innerHTML = para.toUpperCase();
                                document.querySelectorAll(".image")[0].setAttribute("src","Images/"+para+ ".png")
                                var soundn = new Audio("sounds/n.mp3")
                                soundn.play()
                                break;

                                case "o":
                                document.querySelector(".letter").innerHTML = para.toUpperCase();
                                document.querySelectorAll(".image")[0].setAttribute("src","Images/"+para+ ".png")
                                var soundo = new Audio("sounds/o.mp3")
                                soundo.play()
                                break;

                                case "p":
                                document.querySelector(".letter").innerHTML = para.toUpperCase();
                                document.querySelectorAll(".image")[0].setAttribute("src","Images/"+para+ ".png")
                                var soundp = new Audio("sounds/p.mp3")
                                soundp.play()
                                break;

                                case "q":
                                document.querySelector(".letter").innerHTML = para.toUpperCase();
                                document.querySelectorAll(".image")[0].setAttribute("src","Images/"+para+ ".png")
                                var soundq = new Audio("sounds/q.mp3")
                                soundq.play()
                                break;

                                
                                case "r":
                                document.querySelector(".letter").innerHTML = para.toUpperCase();
                                document.querySelectorAll(".image")[0].setAttribute("src","Images/"+para+ ".png")
                                var soundr = new Audio("sounds/r.mp3")
                                soundr.play()
                                break;

                                
                                case "s":
                                document.querySelector(".letter").innerHTML = para.toUpperCase();
                                document.querySelectorAll(".image")[0].setAttribute("src","Images/"+para+ ".png")
                                var sounds = new Audio("sounds/s.mp3")
                                sounds.play()
                                break;

                                
                                case "t":
                                document.querySelector(".letter").innerHTML = para.toUpperCase();
                                document.querySelectorAll(".image")[0].setAttribute("src","Images/"+para+ ".png")
                                var soundt = new Audio("sounds/t.mp3")
                                soundt.play()
                                break;

                                
                                case "u":
                                document.querySelector(".letter").innerHTML = para.toUpperCase();
                                document.querySelectorAll(".image")[0].setAttribute("src","Images/"+para+ ".png")
                                var soundu = new Audio("sounds/u.mp3")
                                soundu.play()
                                break;

                                
                                case "v":
                                document.querySelector(".letter").innerHTML = para.toUpperCase();
                                document.querySelectorAll(".image")[0].setAttribute("src","Images/"+para+ ".png")
                                var soundv = new Audio("sounds/v.mp3")
                                soundv.play()
                                break;

                                
                                case "w":
                                document.querySelector(".letter").innerHTML = para.toUpperCase();
                                document.querySelectorAll(".image")[0].setAttribute("src","Images/"+para+ ".png")
                                var soundw = new Audio("sounds/w.mp3")
                                soundw.play()
                                break;

                                
                                case "x":
                                document.querySelector(".letter").innerHTML = para.toUpperCase();
                                document.querySelectorAll(".image")[0].setAttribute("src","Images/"+para+ ".png")
                                var soundx = new Audio("sounds/x.mp3")
                                soundx.play()
                                break;

                                
                                case "y":
                                document.querySelector(".letter").innerHTML = para.toUpperCase();
                                document.querySelectorAll(".image")[0].setAttribute("src","Images/"+para+ ".png")
                                var soundy = new Audio("sounds/y.mp3")
                                soundy.play()
                                break;

                                
                                case "z":
                                document.querySelector(".letter").innerHTML = para.toUpperCase();
                                document.querySelectorAll(".image")[0].setAttribute("src","Images/"+para+ ".png")
                                var soundz = new Audio("sounds/z.mp3")
                                soundz.play()
                                break;
            
        default:
            break;
    }




}