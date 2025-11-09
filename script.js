const select = document.getElementById('angle')
select.onclick = function () {
    selectValue = select.value
    console.log(selectValue)

    const hyp = document.querySelector('.hyp')
    const adj = document.querySelector('.adj')
    const opp = document.querySelector('.opp')

    const refresh = document.querySelector('.refresh')
    refresh.onclick = () =>{
        window.location.href = "index.html"
    }


    if (selectValue === "hyp") {
        hyp.style.display = "block"
        adj.style.display = "none"
        opp.style.display = "none"
        const button = document.querySelector('.bu')


        button.onclick = function () {

            let a = document.getElementById("hypa").value
            let b = document.getElementById("hypb").value
            a = Number(a)
            b = Number(b)

            if (a === 0 || b === 0) {
                console.log("Error: Fields cannot be empty")
                exit
            }

            let diagram = document.querySelector('.di')
            diagram.style.display = "block"
            let hypvalue = document.getElementById('hyp')
            let adjvalue = document.getElementById('adj')
            let oppvalue = document.getElementById('opp')

            hypvalue.textContent = "?"
            adjvalue.textContent = b
            oppvalue.textContent = a

            console.log(`a value is ${a}`)

            let c = (a ** 2) + (b ** 2)
            c = Math.sqrt(c)
            console.log(`The hypotenus of is ${c}`)
            let answer = document.querySelector('.ans')
            answer.style.display = "flex"
            let diagramans = document.querySelector('.dians')
            diagramans.style.display = "flex"
            let hypans = document.getElementById('anshyp')
            let adjans = document.getElementById('ansadj')
            let oppans = document.getElementById('ansopp')
            hypans.textContent = c
            adjans.textContent = b
            oppans.textContent = a
            let explanation = `Solving for Hypothenus...<br> From Pythagoras Theorem, the sum of the square of the <b>OPPosite</b> and the <b>Adjacent</b> is equal to the <b>Hypothenus</b> <br> Now we are solving for the value of the Hypothenus where opposite is ${a} and the Adjacent is ${b}. <br> Hyp<sup>2</sup> = Opp<sup>2</sup> + Adj<sup>2</sup> <br> Hyp<sup>2</sup> = ${a}<sup>2</sup> + ${b}<sup>2</sup> <br> Finding the square root... <br> Hyp = ${c}`
            let explain = document.getElementById("explanation")
            explain.innerHTML = explanation

            // return window.location.href = "index.html"
        }

    } else if (selectValue === "adj") {
        adj.style.display = "block"
        hyp.style.display = "none"
        opp.style.display = "none"

        const button = document.querySelector('.buad')


        button.onclick = function () {

            let a = document.getElementById("adja").value
            let b = document.getElementById("adjb").value
            a = Number(a)
            b = Number(b)

            if (a === 0 || b === 0) {
                console.log("Error: Fields cannot be empty")
                // exit
            }

            let diagram = document.querySelector('.di')
            diagram.style.display = "block"
            let hypvalue = document.getElementById('hyp')
            let adjvalue = document.getElementById('adj')
            let oppvalue = document.getElementById('opp')

            hypvalue.textContent = a
            adjvalue.textContent = "?"
            oppvalue.textContent = b

            console.log(`a value is ${a}`)

            let c = (a ** 2) - (b ** 2)
            c = Math.sqrt(c)
            console.log(`The hypotenus of is ${c}`)
            const view = document.querySelector('.view')
            view.style.display = "block"
            view.onclick = function () {
                let answer = document.querySelector('.ans')
                //  view.classList.add("active")
                view.classList.toggle("active")
                const visible = view.getAttribute("data-visible")
                if (visible === "false") {
                    console.log("This is true")
                    view.setAttribute("data-visible", "true")
                    view.textContent = "Close answer"

                     answer.style.display = "flex"
                    let diagramans = document.querySelector('.dians')
                    diagramans.style.display = "flex"
                    let hypans = document.getElementById('anshyp')
                    let adjans = document.getElementById('ansadj')
                    let oppans = document.getElementById('ansopp')
                    hypans.textContent = a
                    adjans.textContent = c
                    oppans.textContent = b
                    let explanation = `Solving for Adjacent...<br> From Pythagoras Theorem, the sum of the square of the <b>OPPosite</b> and the <b>Adjacent</b> is equal to the <b>Hypothenus</b> <br> Now we are solving for the value of the Adjacent where Hypothenus is ${a} and the Opposite is ${b}.<br> Hyp<sup>2</sup> = Opp<sup>2</sup> + Adj<sup>2</sup> <br>We are finding <b>Adj</b>  so we make it subject of the formula <br> Adj<sup>2</sup> = Hyp<sup>2</sup> - Opp<sup>2</sup> <br> Adj<sup>2</sup> = ${a}<sup>2</sup> - ${b}<sup>2</sup> <br> Finding the square root... <br> Adj = ${c}`
                    let explain = document.getElementById("explanation")
                    explain.innerHTML = explanation


                } else {
                    console.log("This is false")
                    view.setAttribute("data-visible", "false")
                    view.textContent = "View answer"

                     answer.style.display = "none"
                    let diagramans = document.querySelector('.dians')
                    diagramans.style.display = "none"

                    
                   
                }

                // answer.style.display = "flex"
                // let diagramans = document.querySelector('.dians')
                // diagramans.style.display = "flex"
                // let hypans = document.getElementById('anshyp')
                // let adjans = document.getElementById('ansadj')
                // let oppans = document.getElementById('ansopp')
                // hypans.textContent = a
                // adjans.textContent = c
                // oppans.textContent = b
                // let explanation = `Solving for Adjacent...<br> From Pythagoras Theorem, the sum of the square of the <b>OPPosite</b> and the <b>Adjacent</b> is equal to the <b>Hypothenus</b> <br> Now we are solving for the value of the Adjacent where Hypothenus is ${a} and the Opposite is ${b}.<br> Hyp<sup>2</sup> = Opp<sup>2</sup> + Adj<sup>2</sup> <br>We are finding <b>Adj</b>  so we make it subject of the formula <br> Adj<sup>2</sup> = Hyp<sup>2</sup> - Opp<sup>2</sup> <br> Adj<sup>2</sup> = ${a}<sup>2</sup> - ${b}<sup>2</sup> <br> Finding the square root... <br> Adj = ${c}`
                // let explain = document.getElementById("explanation")
                // explain.innerHTML = explanation
            }
        }

    } else if (selectValue === "opp") {
        opp.style.display = "block"
        hyp.style.display = "none"
        adj.style.display = "none"

        const button = document.querySelector('.buop')


        button.onclick = function () {

            let a = document.getElementById("oppa").value
            let b = document.getElementById("oppb").value
            a = Number(a)
            b = Number(b)

            if (a === 0 || b === 0) {
                console.log("Error: Fields cannot be empty")
                // exit
            }

            let diagram = document.querySelector('.di')
            diagram.style.display = "block"
            let hypvalue = document.getElementById('hyp')
            let adjvalue = document.getElementById('adj')
            let oppvalue = document.getElementById('opp')

            hypvalue.textContent = a
            adjvalue.textContent = b
            oppvalue.textContent = "?"

            console.log(`a value is ${a}`)

            let c = (a ** 2) - (b ** 2)
            c = Math.sqrt(c)
            console.log(`The hypotenus of is ${c}`)
            let answer = document.querySelector('.ans')
            answer.style.display = "flex"
            let diagramans = document.querySelector('.dians')
            diagramans.style.display = "flex"
            let hypans = document.getElementById('anshyp')
            let adjans = document.getElementById('ansadj')
            let oppans = document.getElementById('ansopp')
            hypans.textContent = a
            adjans.textContent = c
            oppans.textContent = b
            let explanation = `Solving for Opposite...<br> From Pythagoras Theorem, the sum of the square of the <b>OPPosite</b> and the <b>Adjacent</b> is equal to the <b>Hypothenus</b> <br> Now we are solving for the value of the Opposite where Hypothenus is ${a} and the Adjacenet is ${b}.<br> Hyp<sup>2</sup> = Opp<sup>2</sup> + Adj<sup>2</sup> <br>We are finding <b>Opp</b>  so we make it subject of the formula <br> Opp<sup>2</sup> = Hyp<sup>2</sup> - Adj<sup>2</sup> <br> Opp<sup>2</sup> = ${a}<sup>2</sup> - ${b}<sup>2</sup> <br> Finding the square root... <br> Opp = ${c}`
            let explain = document.getElementById("explanation")
            explain.innerHTML = explanation
        }

    }




}
