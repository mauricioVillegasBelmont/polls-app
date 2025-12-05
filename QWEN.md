# Polls App

## Project Overview
Esta es una aplicación React + TypeScript + Vite + tailwindcss que implementa compilación dinámica y permite realizar encuestas a segmentos preestablecidos de forma flexible. La aplicación sigue un patrón de arquitectura modular con diferentes funcionalidades separadas en módulos distintos.

## package manager
- pnpm

## Architecture
La aplicación está estructurada de la siguiente manera como ejemplo:
```
.
├── public
│   └── test.json
└── src/
    ├── assets/
    ├── module/
    │   ├── assets/
    │   ├── components/
    │   ├── context/
    │   ├── hooks/
    │   ├── types/
    │   └── utils/
    ├── module_2/
    │   ├── assets/
    │   ├── components/
    │   ├── context/
    │   ├── hooks/
    │   ├── types/
    │   └── utils/
    ├── etc/
    │   ├── etc/
    │   ...
    │   ...
    ├── types/
    ├── utils/
    ├── app.tsx
    └── main.tsx
```
## backups
- Omitir todas las carpetas y sus archivos o archivos marcados como \*.back y \*.back.\* Estos son archivos utilizados por el desarrollador como copia de seguridad para restaurar manualmente cualquier cambio.

## Configuraton file
```json
{
  "allowedSegments": ["segment1", "segment2"],
  "endpoint": "./service",
  "results":{
    "evaluator": "./default", // prefetch a js file used for evaluate results
    "component": "default", // name of the component that use the evaluator
    "content": [
      {
        "id":"elementId",
        "customHtml":"...",
        "customData":"...",
        ...
      },
      ...
    ]
  },
  "steps": [
    {
      "step": 1,
      "thread": "main", // default value “main”,
      "type": "multiple",  // default value “default”, "multiple", "confirm"
      "min": 1, // default value 1
      "max": 8, // default value “this.answers.length”
      "question": "¿Qué tienes domiciliado en tu tarjeta bancaria (crédito/débito)?",
      "info": "ELIGE LOS QUE APLIQUEN", // opcional
      "shuffle": [0,1,2,3,4,5],
      "answers": [
        {
          "text": "Agua (OAPAS, SAPASA)",
          "value": "agua",
          "thread_setter": "main", // opcional, default value “main”
        },
        {
          "text": "Gas / gas natural",
          "value": "gas",
        },
        {
          "text": "Luz (CFE)",
          "value": "luz",
        },
        {
          "text": "Servicio de Streaming",
          "value": "streaming",
          "thread_setter": "digital"
        },
        ...
        {
          "text": "Otro",
          "value": "otro",
          "to_step": 3,
          "type": "button-inline-text", // button component "button-inline-text", default value “button”
          "confirm": true, // default value False | throw "showConfirm" event al seleccionarse
          "placeholder": "ingresa tu respuesta o da click en siguiente", // prop de componente "button-inline-text"
          "empty": true // prop de componente "button-inline-text"
        }
      ]
    },
    ...
  ]
}
```
## modules:
1. PollManager
  - api
  - context
    - Context
    - Provider
    - Reducer
  - hooks
  - types
  - utils
2. StepManager
  - components
    - stepManager
    - ConfirmButton
  - context
    - Context
    - Provider
    - Reducer
  - componentContext
    - Context
    - Provider
    - Reducer
  - hooks
  - types
  - utils
3. AnsManager
  - components
    - ansManager
4. GUI
  - components
    - ProgressBar
    - Input
    - Button
    - Select
5. ResultManager
  - components
    - default
  - evaluator
    - default

### PollManager
**Responsabilidades Principales:**
- ✅ get de json de configuracion para inicializacion
- ✅ Administrar progreso del usuario atravez de los steps
- ✅ Gestionar inicialización y finalización del quiz
- ✅ Almacenar en memoria las respuestas del usuario en modo dev
- ✅ Postear respuestas al "API endpoint" despues de cada "StepSubmit"

**config:**
```typescript
{
  allowedSegments: ["key1"], // "all" permite store sin segmento en url | default: ["all"]
  endpoint: "./service",       // backend storage endpoint, "API endpoint" default value “./service”
  steps: [],    // lo utiliza para generar nuevos steps dependiendo del progreso del usuario
}
```

**api:**
Conjunto de funcionalidades opcionales de middleware utilizadas para la comunicación con el endpoint de la API.
- Cifrado y descifrado de extremo a extremo.
- Verificación reCAPTCHA.
- Envío de metapíxeles o píxeles de TikTok.

**component**
como componente mostrara en todo momento los siguientes elementos:
- progresBar
- stepManager
- ConfirmButton

**context**
```typescript
{
  uuid: uuid;                // uuid del usuario
  allowedSegments: allowedSegments[];  // uuid del usuario
  endpoint: string;          // uuid del usuario
  userAnswers: StepAnswer[]; // Array de respuestas por step
  currentStep: number;       // Step actual inicia en 1
  currentThread: string;     // Thread actual
  userThreads: Set<string>;  // Threads activos del usuario
  userProgress: number;      // Progreso numero float entre 0 y 1 (currentStep/totalSteps)
  userSegment: string;       // Segmento del usuario default: "all"
  tkPixel:null;              // unused by the moment
  fbPixel:null;              // unused by the moment
  recaptcha:false;           // unused by the moment
}
```

**Observed Actions**
- `USER_SUBMIT`: Confirmación de respuestas del step actual
- `FINISH_QUIZZ`: Finalización del quiz,

**Flujo de Renderizado:**
1. Solo puede existir un `step 1` en el quiz
2. Usa componentes `stepManager/component/step` para renderizar cada `step`

**Cálculo de Progreso:**
- Si el quiz tiene 12 steps y usuario está en step 6 → `userProgress: 0.5`
- Fórmula: `currentStep / totalSteps`

**Manejo de Finalización:**
1. ✅ Al alcanzar último step o evento `finishQuizz`:
2. ✅ Oculta: `stepManager`, `progressbar`
3. ✅ `result` muestra resultado de valor

**Comunicación con Backend o API endpoint:**
- Verifica parámetro URL `s` contra `config.allowed_segments`
- Si coincide o `allowed_segments: "all"` → POST a `config.endpoint`+"/save"
- Schema de datos enviado:

```typescript
{
  uuid: uuid;                // uuid del usuario
  question: string;          // StepAnswer.question
  value: string|number|string[]|number[];  // Valores extraidos de los "StepAnswer"
  currentThread: string;     // Thread actual
  currentStep: number;       // Step actual inicia en 1
  userSegment: string;       // Segmento del usuario default: "all"
  timestamp: DateTime;       // Valores extraidos de los "StepAnswer"
}
```

**Step Render Management**
- siempre iniciara en "step 1" y thread "main".
- Al submit: rendereara un nuevo StepManager.
- cada userSubmit implicara paso al siguente "currentStep += 1", exceptuandocasos donde la regla "to_step" indique cual step se debe generar (currentStep = to_step).
- independiente mente de cada step "step-manager" deve verificar los valores en "userThreads" seleccionando el step cuyo thread se encuentre primero en la lista.
- el thread default sera siempre "main" pero otros tendran prioridad sobre este.

**Saltos entre Steps:**
```javascript
// Respuesta con to_step: 3
if (StepAnswer.to_step) {
  nextStep = StepAnswer.to_step; // Salta al step 3 directamente
}else{
  nextStep = currentStep+1; // Salta al siguiente step
}
```

**Thread Management:**
- Al encontrar `thread_setter` en submit de StepManager:
  1. Añade el valor a `userThreads`.
  2. al seleccionar el siguiente step cuyo atributo "step" sea igual a "currentStep" priorizara aqel cullo atributo "thread" se encuentre en `userThreads`.

**Redirección por Threads:**
```javascript
// Al submit con thread_setter
if (StepAnswer.thread_setter) {
  userThreads.add(StepAnswer.thread_setter);
}
```

### **2. StepManager - Funcionamiento Detallado**

**Estructura de Datos Context:**
```typescript
{
  visibleStep: number;       // numero de step respondidos por el usuario + 1
  showConfirm: boolean;      // muesta el boton de confirmacion | default: false
  steps: Steps[];            // Array de steps
}
```

**Estructura de Step:**
```typescript
{
  step: number;
  thread: string;                 // default: "main"
  component?: string;             // default: "default"
  question: string;
  info?: string;
  type?: "default"|"confirm" ;    // default: "default"
  min?: number;                   // default: 1
  max?: number;                   // default: max>min || min
  shuffle?: number[]|boolean;     // default: false
  answers: AnswersInputs[];       // Array de respuestas/componentes
}
```

**Estructura de componentContext:**
```typescript
{
  userInputs: input[];
  canSubmit: boolean;
}
```

**Gestión de Respuestas:**
- Si los valores ingresados en los inputs de `userInputs` son validos 'canSubmit: true', y submitCallback es ejecutable.
- Al lanzarse el submitCallback colectara los values de `userInputs` para enviar el action "USER_SUBMIT" con payload: 'Data Submit'.
- si alguno de los inputs en `userInputs` contiene atributos "thread_setter" o "step_setter" se añadiran los valores a la estructura de 'Data Submit'.

**Estructura que envia por step - Data Submit:**
```typescript
  {
    value: string|number|string[]|number[];  // Valores extraidos de los "userInputs"
    question: string;         // Copia de step.question
    stepType: string;         // Copia de step.type
    thread_setter?: string | string[];   // Valores extraidos de los "userInputs"
    step_setter?: number;   // Valores extraidos de los "userInputs"
    timestamp: DateTime;    // dynamic value
  }
```

**Gestión de Respuestas y limites:**
- Se tendra unarreglo con referencia a los inputs que el suario selecciono `userInputs`.
- Si se excede `max` respuestas se removera el primer elemento de `userInputs`.
- Si un input seleccionado es "deseleccionado" se removera la referencia de `userInputs`.
- Lanzara el action `SHOW_CONFIRM` con payload "true" al acanzar el `min` de respuestas automanticamente.
- Lanzara el action `SHOW_CONFIRM` con payload "false" cuando el número de respuestas seleccionadoas por el usuaro sea menor que el `min`.

**Gestión de Respuestas y Confirmación:**
- type default realiza autosubmit "submitCallback" sin confirmar por el usuario si:
  - Type es `default`.
  - El numero de `userInputs` es igual o mayor a `min` y menor o igual a `Max`.
  - Los valores de inputs en `userInputs` son validos.

- Requiere confirmcaión cuando:
  - El numero de `userInputs` es igual o mayor a `min` y menor o igual a `Max` y Type es `confirm`.
  - El usuario selecciono un input con atributo: "confirm: true,"

#### Componente stepManager
Componente de react. realiza render de:
- question: parrafo
- info: parrafo.
- answers: arrreglo de componentes `ansManager`.

**Algoritmo de Shuffle:**
- `shuffle: true` → Todas las respuestas "answers" renderean aleatoriamente
- `shuffle: false` → Orden original de "answers"
- `shuffle: [0,2,4]` → Solo indices 0,2,4 de "answers" se mezclan

### AnsManager
Administra componentes tipo input usando como "children" desde "GUI/components/{component}" o "GUI/components/{component}/index.tsx" agregando propiedades dinamicas.

**Estructura de AnsManager:**
```typescript
{
  text: string;               // valores requeridos
  value: string;              // valores requeridos
  type?: string;              // define component "button-inline-text";default value “button”
  to_step?: number | null;    // default: null
  to_tread?: string | null;   // default: null
  validation?: keyof ValidityFunctions;    // function to check validity
  [key:string]: any | any[];  // attributes in input | button | select used to customize input props
}
```

**ansManager:**
- Input default: `button` boton con props.text, props.value.
- Tipos especiales: por ejemplo `button-text-input` con custom props.

**Estados Visuales:**
- Seleccionado: añade clase `active` automáticamente
- No seleccionado: estado base

### ResultManager
Reemplaza a "PollManager" cuando se llama a 'FINISH_QUIZZ'

**Estructura de AnsManager:**
```typescript
{
  evaluator?: string | 'default'; // prefetch a js file used for evaluate results
  component?: string | 'default';   // name of the component that use the evaluator
  content: contentItem[];
},
```

**Estructura de AnsManager.contentItem:**
```typescript
{
  id: string,
  customHtml?: string,
  customData?:{[key:string]:any},
  [key:string]: any;
}
```

**evaluator:**
- Script que contiene una `function init( userAnswers: StepAnswer[] ):string as id` que determina segun las respuestas contenidas en "userAnswers" cual elemento content sera usado por 'ResultManager/components/{component}'.
- En caso de ser una url al inicio de todo importara el archivo el cual debe contener dicha funcion init o lanzar error.
- el valor "default" impotara el archivo desde 'ResultManager/evaluator/index.ts'.

**component:**
- importa 'ResultManager/components/{component}' o 'ResultManager/components/{component}/index.ts'.

**content:**
es un arreglo de objetos con id obligatorio que utiliza valoes que utilizara 'ResultManager/components/{component}' para funcionar adecuadamente.