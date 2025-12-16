# Frontend Framework: TSS

- Naam: Tim Noelmans
- Klasgroep: IAO3

TSS is a react like frontend framework that looks like CSS.

## Code Example

```
@component Root {
    script {
        let name = "bob";
        function shout(x) { return x.toUpperCase() }
    }

    div#main-div.section {
        @if (name == "bob") {
            p.special {
                content: "Hi bob!";
            }
        }

        h1.title.pink-title {
            content: "hello " name "!";
        }

        ChildComponent {
            message: { shout("nested!") };
        }
    }
}

@component ChildComponent {
    div.child-container {
        p {
            content: "Child says: " message;
        }
    }
}
```

## Compilation Output

The TSS code specified above will be compiled to the following JavaScript code:

```js
// --- Component: ChildComponent ---
function ChildComponent(props) {
    const { message } = props || {};
    
    const el_1 = document.createElement("div");
    el_1.classList.add("child-container");

    const el_2 = document.createElement("p");
    el_2.textContent = "Child says: " + message;

    el_1.appendChild(el_2);

    return el_1;
}

// --- Component: Root ---
function Root(props) {
    let name = "bob";
    function shout(x) { return x.toUpperCase() }

    const el_1 = document.createElement("div");
    el_1.id = "main-div";
    el_1.className = "section";

    if (name == "bob") {
        const el_2 = document.createElement("p");
        el_2.className = "special";
        el_2.textContent = "Hi bob!";
        
        el_1.appendChild(el_2);
    }

    onst el_3 = document.createElement("h1");
    el_3.className = "title pink-title";
    el_3.textContent = "hello " + name + "!";

    el_1.appendChild(el_3);

    const el_4 = ChildComponent({
        message: shout("nested!")
    });

    el_1.appendChild(el_4);

    return el_1;
}

TSSDom.render(Root(), document.getElementById("app"));
```

## EBNF Description

```antlrv4-tool
TODO
```