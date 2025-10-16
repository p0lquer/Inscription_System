//jquery
$(document).ready(function () {

  const inputNameSelector = "#name";
  const inputProvinceSelector = "#province";
  const inputCarrerSelector = "#carrer";
  const inputCitySelector = "#city";
  const horarioGroupSelector = '#horario-group input';
  const saveBtnSelector = "#save-btn";
  const clearBtnSelector = "#clear-btn";
  const inputCalleSelector = "#calle";
  const FormContainerSelector = "#form-container";
  const personalDataFormSelector = "#personal-data-form";
  const continuarBtnSelector = "#continuar-btn";
  const backBtnSelector = "#volver-btn";
  const atrasBtnSelector = "#atras-btn";
  const finBtnSelector = "#finalizar-btn";
  
  let storedMateriasData = null;
//events
$(saveBtnSelector).on("click",function(){
  Validate();
})

$(clearBtnSelector).on("click", function(){
  Clear();
});

//handlers
function Validate() {
  let isValid = true;
  isValid = InputValidator(inputCalleSelector, isValid);
  isValid = InputValidator(inputNameSelector, isValid);
  isValid = InputValidator(inputProvinceSelector, isValid);
  isValid = InputValidator(inputCarrerSelector, isValid);
  isValid = InputValidator(inputCitySelector, isValid);
  if(isValid) {
    ShowHorarioForm();
  } else {
    console.log("Por favor complete todos los campos de datos personales");
  }
  
  return isValid;
}

function ShowHorarioForm() {
  $(personalDataFormSelector).hide();
  
  const carreraValue = $(inputCarrerSelector).val();
  const htmlForm = GenerateHtmlForm(carreraValue);
  $(FormContainerSelector).html(htmlForm);
  
  if(storedMateriasData) {
    setTimeout(() => {
      RestoreSelections(storedMateriasData);
    }, 100);
  }
  
  AttachHorarioEvents();
}

function RestoreSelections(materiasData) {
  materiasData.forEach(materia => {
    $(`input[name="horario-${materia.id}"][value="${materia.value}"]`).prop('checked', true).addClass("input-success");
  });
}

function AttachHorarioEvents() {
  const carreraValue = $(inputCarrerSelector).val();
  const materias = GetMateriasByCarrera(carreraValue);
  
  materias.forEach(materia => {
    $(`input[name="horario-${materia.id}"]`).change(function() {
      $(`input[name="horario-${materia.id}"]`).removeClass("input-error").addClass("input-success");
    });
  });
  
  $(continuarBtnSelector).on("click", function() {
    let selectedMaterias = [];
    let validCount = 0;
    
    materias.forEach(materia => {
      const checkedRadio = $(`input[name="horario-${materia.id}"]:checked`);
      const horarioValue = checkedRadio.val();
      
      if(horarioValue) {
        const horarioText = checkedRadio.next('label').text().trim();
        selectedMaterias.push({ 
          id: materia.id,
          name: materia.name, 
          horario: horarioText,
          value: horarioValue
        });
        $(`input[name="horario-${materia.id}"]`).removeClass("input-error").addClass("input-success");
        validCount++;
      } else {
        $(`input[name="horario-${materia.id}"]`).removeClass("input-success").addClass("input-error");
      }
    });
    
    if(validCount === 5) {
      storedMateriasData = selectedMaterias;
      const confirmationHtml = GenerateConfirmation(selectedMaterias);
      $(FormContainerSelector).html(confirmationHtml);
      console.log("Materias seleccionadas:", selectedMaterias);
    }else {
      alert("Por favor seleccione un horario para cada materia.");
      return;
     }
  });
  
  $(atrasBtnSelector).on("click", function() {
    $(FormContainerSelector).html("");
    $(personalDataFormSelector).show();
  });
}

function GetMateriasByCarrera(carrera) {
  const materiasPorCarrera = {
    "Desarrollo": [
      { id: "prog1", name: "Programación 1" },
      { id: "prog2", name: "Programación 2" },
      { id: "bd", name: "Base de Datos" },
      { id: "web", name: "Desarrollo Web" },
      { id: "movil", name: "Desarrollo Móvil" }
    ],
    "Ciberseguridad": [
      { id: "redes", name: "Redes y Comunicaciones" },
      { id: "cripto", name: "Criptografía" },
      { id: "hacking", name: "Hacking Ético" },
      { id: "forense", name: "Análisis Forense" },
      { id: "seginfo", name: "Seguridad de la Información" }
    ],
    "Multimedia": [
      { id: "diseno", name: "Diseño Gráfico" },
      { id: "animacion", name: "Animación 3D" },
      { id: "video", name: "Producción de Video" },
      { id: "audio", name: "Producción de Audio" },
      { id: "efectos", name: "Efectos Visuales" }
    ],
    "IA": [
      { id: "ml", name: "Machine Learning" },
      { id: "dl", name: "Deep Learning" },
      { id: "nlp", name: "Procesamiento de Lenguaje Natural" },
      { id: "vision", name: "Visión por Computadora" },
      { id: "robotica", name: "Robótica e IA" }
    ],
    "Redes": [
      { id: "fundamentos", name: "Fundamentos de Redes" },
      { id: "protocolos", name: "Protocolos de Redes" },
      { id: "seguridad", name: "Seguridad en Redes" },
      { id: "administracion", name: "Administración de Redes" },
      { id: "cloud", name: "Redes en la Nube" }
    ]
  };
  
  return materiasPorCarrera[carrera] || materiasPorCarrera["Desarrollo"];
}

function GenerateHtmlForm(carrera) {
    const materias = GetMateriasByCarrera(carrera);
    
    let materiasAccordion = "";
    materias.forEach(materia => {
      const allDays = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];
      const shuffledDays = allDays.sort(() => Math.random() - 0.5);
      const selectedDays = shuffledDays.slice(0, 3);     
      console.log(selectedDays[2]);
      materiasAccordion += `
        <div class="accordion-item">
          <h2 class="accordion-header">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" 
                    data-bs-target="#collapse${materia.id}" aria-expanded="false" aria-controls="collapse${materia.id}">
              ${materia.name}
            </button>
          </h2>
          <div id="collapse${materia.id}" class="accordion-collapse collapse" data-bs-parent="#materias">
            <div class="accordion-body">
             
              
              <h6>Seleccione el horario:</h6>
              <div class="mb-3 d-flex justify-content-around">
                <div class="form-check form-switch">
                  <input class="form-check-input" type="radio" name="horario-${materia.id}" id="${materia.id}-vesp" value="Vespertino" role="switch">
                  <label class="form-check-label" for="${materia.id}-vesp">${selectedDays[0]} 8:00 AM - 12:00 PM</label>
                </div>
                <div class="form-check form-switch">
                  <input class="form-check-input" type="radio" name="horario-${materia.id}" id="${materia.id}-mat" value="Matutino" role="switch">
                  <label class="form-check-label" for="${materia.id}-mat">${selectedDays[1]} 1:30 PM - 4:00 PM</label>
                </div>
                <div class="form-check form-switch">
                  <input class="form-check-input" type="radio" name="horario-${materia.id}" id="${materia.id}-noc" value="Nocturno" role="switch">
                  <label class="form-check-label" for="${materia.id}-noc">${selectedDays[2]} 7:00 PM - 10:00 PM</label>
                </div>
              </div>
            </div>
          </div>
        </div>`;
    });
    
    const htmlForm = ` <div class="form card">
            <div class="card-body">
              <h5 class="card-title text-center">Selección de Materias</h5>
              <div class="accordion" id="materias">
                ${materiasAccordion}
              </div><!-- Close accordion -->
              
              <div class="d-flex justify-content-between mt-3 p-3">
                <button id="atras-btn" class="btn btn-outline-danger">Atrás</button>
                <button id="continuar-btn" class="btn btn-outline-primary">Continuar</button>
              </div>
            </div>
          </div>`

        return htmlForm;
 }

function GenerateConfirmation(selectedMaterias) {
  const nombre = $(inputNameSelector).val();
  const provincia = $(inputProvinceSelector).val();
  const ciudad = $(inputCitySelector).val();
  const calle = $(inputCalleSelector).val();
  const carrera = $(inputCarrerSelector).find("option:selected").text();
  
  
  let materiasRows = "";
  selectedMaterias.forEach((materia, index) => {
    let dayCells = { lu: '', ma: '', mi: '', ju: '', vi: '', sa: '' };
    
    if(materia.horario.startsWith("Lun")) {
      dayCells.lu = materia.horario;
    } else if(materia.horario.startsWith("Mar")) {
      dayCells.ma = materia.horario;
    } else if(materia.horario.startsWith("Mié")) {
      dayCells.mi = materia.horario;
    } else if(materia.horario.startsWith("Jue")) {
      dayCells.ju = materia.horario;
    } else if(materia.horario.startsWith("Vie")) {
      dayCells.vi = materia.horario;
    } else if(materia.horario.startsWith("Sáb")) {
      dayCells.sa = materia.horario;
    }
    
    materiasRows += `
      <tr>
        <th scope="row">${index + 1}</th>
        <td><strong>${materia.name}</strong></td>
        <td class="text-center">${dayCells.lu || ''}</td>
        <td class="text-center">${dayCells.ma || ''}</td>
        <td class="text-center">${dayCells.mi || ''}</td>
        <td class="text-center">${dayCells.ju || ''}</td>
        <td class="text-center">${dayCells.vi || ''}</td>
        <td class="text-center">${dayCells.sa || ''}</td>
      </tr>`;
  });
  
  const confirmationHtml = `
    <div class="card">
      <div class="card-body">
        <h5 class="card-title text-center">Confirmación de Inscripción</h5>
        
        <div class="card mb-8">
          <h3 class="card-header text-bg-primary h4">Datos Básicos</h3>
          <ul class="list-group list-group-flush">
            <li class="list-group-item">
              <strong class="fw-semibold">Nombre:</strong> ${nombre.charAt(0).toUpperCase() + nombre.slice(1)}
            </li>
            <li class="list-group-item">
              <strong class="fw-semibold">Provincia:</strong> ${provincia}
            </li>
            <li class="list-group-item">
              <strong class="fw-semibold">Ciudad:</strong> ${ciudad}
            </li>
            <li class="list-group-item">
              <strong class="fw-semibold">Calle:</strong> ${calle}
            </li>
            <li class="list-group-item">
              <strong class="fw-semibold">Carrera:</strong> ${carrera}
            </li>
          </ul>
        </div>
        
        <h4 class="text-center mb-3 mt-4">Horario de Materias</h4>
        <table class="table table-striped table-bordered mt-3 mb-0">
          <thead class="table-primary">
            <tr>
              <th scope="col">#</th>
              <th scope="col">Materia</th>
              <th scope="col">Lu</th>
              <th scope="col">Ma</th>
              <th scope="col">Mi</th>
              <th scope="col">Ju</th>
              <th scope="col">Vi</th>
              <th scope="col" class="table-light">Sa</th>
            </tr>
          </thead>
          <tbody class="table-group-divider">
            ${materiasRows}
          </tbody>
        </table>
        
        <div class="d-flex justify-content-between mt-3">
          <button id="volver-btn" class="btn btn-outline-secondary">Volver</button>
          <button id="finalizar-btn" class="btn btn-success fw-semibold">Finalizar Inscripción</button>
        </div>
      </div>
    </div>`;

  
  setTimeout(() => {
    $(backBtnSelector).on("click", function() {
      ShowHorarioForm();
    });
    
    $(finBtnSelector).on("click", function() {
      storedMateriasData = null; 
      alert("¡Inscripción finalizada exitosamente!\n\nGracias por inscribirse.");
      location.reload(); 
    });
  }, 100);
  
  return confirmationHtml;
 }


function InputValidator(inputSelector, isValid) {
  const value = $(inputSelector).val();
  
  if (value == "" || value == null || value == undefined) {
    $(inputSelector).addClass("input-error");
    $(inputSelector).removeClass("input-success");
    return false;
  } else {
    $(inputSelector).addClass("input-success");
    $(inputSelector).removeClass("input-error");
    return isValid;
  }
}

function Clear() {
  $(inputNameSelector).val("").removeClass("input-success").removeClass("input-error").focus(); 
  $(inputProvinceSelector).val("").removeClass("input-success").removeClass("input-error"); 
  $(inputCarrerSelector).val("").removeClass("input-success").removeClass("input-error");
  $(inputCitySelector).val("").removeClass("input-success").removeClass("input-error");
  $(horarioGroupSelector).prop('checked', false).removeClass("input-success").removeClass("input-error");
  $(inputCalleSelector).val("").removeClass("input-success").removeClass("input-error");
}



});

 
