// Boot file: pinia
// Registra o Pinia como plugin Vue antes da aplicacao montar

import { createPinia } from 'pinia'

export default ({ app }) => {
  app.use(createPinia())
}
