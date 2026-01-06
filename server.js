/** Labb 3 - Startkod **/

/* ********************************************************* */
/* *** Uppsättning av variabler och hjälpfunktioner. *** */

/* Läs, men förändra inte nedanstående funktioner.
 * Uppgifter kan bero på dem och du behöver veta vad uppgifterna refererar till.
 * Ändra inget i koden förrän du ser texten "Uppsättning färdig" i kommentarerna.
 */

const PORT = process.env.PORT || 3000;

// Hjälpare för id-generering (använd den i Uppgift 3)
function nextId() {
  const n = tasks.length + 1;
  return String(n).padStart(3, '0');
}

//Fördefinierad array som simulerar lagring av uppgifter
const tasks = []; // ändra inte namnet på denna variabel

/* *** Uppsättning färdig *** */

/* ********************************************************* */
/* *** Labb 3 start *** */

/* **  Uppgift 0:
 * I terminalen, kör kommando npm ci för att installera allt som krävs för att utföra och testa labben.
 ** */

/* ** Uppgift 1
 * Importera express-modulen, skapa och starta servern.
 * Servern ska köras på porten lagrad i den *befintliga* variabeln PORT
 * Servern ska konfigureras till att använda JSON.
 *
 * Skriv din kod här nedanför: ** */
const express = require("express"); //uppgift 1
const app =express ();
app.use(express.json());
app.listen(PORT, () => {
  console.log(`Server körs på http://localhost:${PORT}`);
});
 


/* ** Uppgift 2:
 * Skapa en GET-route till endpointen tasks.
 * Svaret ska bestå av hela tasks-arrayen, dvs. *alla* tasks.
 *
 * Skriv din kod här nedanför: ** */
/* ** Uppgift 2: GET /tasks ** */
app.get("/tasks", (req, res) => {
  res.status(200).json(tasks);
});


/* ** Uppgift 3:
 * Skapa en POST-route till endpointen tasks som lägger till nya uppgifter.
 * En task ska ha ett unikt numeriskt ID (formatet XXX), en titel från användaren och status om den är klar eller inte.
 * Ny task ska lagras i arrayen och svaret ska bestå av nyligen skapadade task-objektet.
 *
 * Skriv din kod här nedanför: ** */
/* ** Uppgift 3: POST /tasks ** */


  /* ** Uppgift 3: POST /tasks ** */
app.post("/tasks", (req, res) => {
  const { title, dueDate, done } = req.body;

  // Skapa nytt task-objekt
  const newTask = {
    id: nextId(),
    title: title || "",
    dueDate: dueDate || null,
    done: done === true // säkerställ boolean
  };

  tasks.push(newTask);
  res.status(201).json(newTask);
});


/* ** Uppgift 4:
 * Skapa en GET-route till endpointen /tasks/:id
 * Denna route ska ta emot id för önskad task som en URL-parameter
 * Servern ska svara med den task som hittas baserat på id
 *
 * Exempel: GET /tasks/001 ska returnera task-objektet som som har id:001"
 *
 * Skriv din kod här nedanför: ** */
/* ** Uppgift 4: GET /tasks/:id ** */

app.get("/tasks/:id", (req, res) => {
  const id = req.params.id;
  const task = tasks.find(t => t.id === id);


  if (!task) {
   res.status(404).json({ error: "Task not found" });
   return;
  }

  res.status(200).json(task);
});
