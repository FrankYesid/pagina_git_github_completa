'use client'

import { useState } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { BookOpen, Github, Terminal, CheckCircle, ExternalLink, Users, Code, GitBranch, GitPullRequest, GitMerge, AlertCircle, Lightbulb, Target } from 'lucide-react'

export default function Home() {
  const [completedActivities, setCompletedActivities] = useState<string[]>([])

  const toggleActivity = (activityId: string) => {
    setCompletedActivities(prev => 
      prev.includes(activityId) 
        ? prev.filter(id => id !== activityId)
        : [...prev, activityId]
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="flex justify-center items-center gap-3 mb-4">
            <GitBranch className="w-10 h-10 text-orange-500" />
            <Github className="w-10 h-10 text-gray-800 dark:text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Guía Completa de Git y GitHub
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Aprende a dominar el control de versiones y la colaboración en desarrollo de software con esta guía estructurada y práctica.
          </p>
        </div>

        {/* Main Tabs */}
        <Tabs defaultValue="github" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-8">
            <TabsTrigger value="github" className="flex items-center gap-2">
              <Github className="w-4 h-4" />
              GitHub
            </TabsTrigger>
            <TabsTrigger value="git" className="flex items-center gap-2">
              <Terminal className="w-4 h-4" />
              Git
            </TabsTrigger>
          </TabsList>

          {/* GitHub Tab */}
          <TabsContent value="github" className="space-y-6">
            {/* What is GitHub */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Github className="w-5 h-5" />
                  ¿Qué es GitHub?
                </CardTitle>
                <CardDescription>
                  La plataforma líder para desarrollo colaborativo y control de versiones
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-gray-700 dark:text-gray-300">
                  GitHub es una plataforma de desarrollo colaborativo basada en Git que permite a los desarrolladores:
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Alojar y gestionar repositorios de código en la nube</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Colaborar en proyectos con equipos de cualquier tamaño</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Controlar versiones y historial de cambios</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Integrar herramientas de CI/CD y automatización</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Step by Step Usage */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5" />
                  Uso Paso a Paso
                </CardTitle>
                <CardDescription>
                  Aprende a utilizar GitHub desde cero
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-3">
                    <h4 className="font-semibold flex items-center gap-2">
                      <Badge variant="secondary">1</Badge>
                      Crear Repositorios
                    </h4>
                    <ul className="text-sm space-y-1 text-gray-600 dark:text-gray-400 ml-6">
                      <li>• Inicia sesión en github.com</li>
                      <li>• Click en "+" → "New repository"</li>
                      <li>• Asigna nombre y descripción</li>
                      <li>• Elige público o privado</li>
                      <li>• Inicializa con README si deseas</li>
                    </ul>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-semibold flex items-center gap-2">
                      <Badge variant="secondary">2</Badge>
                      Realizar Commits
                    </h4>
                    <ul className="text-sm space-y-1 text-gray-600 dark:text-gray-400 ml-6">
                      <li>• Clona: <code className="bg-gray-100 px-1 rounded">git clone URL</code></li>
                      <li>• Realiza cambios en archivos</li>
                      <li>• Añade cambios: <code className="bg-gray-100 px-1 rounded">git add .</code></li>
                      <li>• Confirma: <code className="bg-gray-100 px-1 rounded">git commit -m "mensaje"</code></li>
                      <li>• Sube: <code className="bg-gray-100 px-1 rounded">git push</code></li>
                    </ul>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-semibold flex items-center gap-2">
                      <Badge variant="secondary">3</Badge>
                      Gestión de Branches
                    </h4>
                    <ul className="text-sm space-y-1 text-gray-600 dark:text-gray-400 ml-6">
                      <li>• Crea rama: <code className="bg-gray-100 px-1 rounded">git branch nombre</code></li>
                      <li>• Cambia rama: <code className="bg-gray-100 px-1 rounded">git checkout nombre</code></li>
                      <li>• Fusiona: <code className="bg-gray-100 px-1 rounded">git merge nombre</code></li>
                      <li>• Elimina: <code className="bg-gray-100 px-1 rounded">git branch -d nombre</code></li>
                    </ul>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-semibold flex items-center gap-2">
                      <Badge variant="secondary">4</Badge>
                      Pull Requests
                    </h4>
                    <ul className="text-sm space-y-1 text-gray-600 dark:text-gray-400 ml-6">
                      <li>• Sube tu rama: <code className="bg-gray-100 px-1 rounded">git push origin nombre</code></li>
                      <li>• En GitHub, click "New pull request"</li>
                      <li>• Selecciona ramas a comparar</li>
                      <li>• Revisa cambios y crea PR</li>
                      <li>• Espera revisión y fusión</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Best Practices */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lightbulb className="w-5 h-5" />
                  Buenas Prácticas
                </CardTitle>
                <CardDescription>
                  Optimiza tu flujo de trabajo con estas recomendaciones
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-semibold flex items-center gap-2">
                      <Users className="w-4 h-4" />
                      Gestión de Issues
                    </h4>
                    <ul className="text-sm space-y-2 text-gray-600 dark:text-gray-400">
                      <li>• Crea issues descriptivos con títulos claros</li>
                      <li>• Usa etiquetas para categorizar (bug, enhancement)</li>
                      <li>• Asigna responsables y fechas límite</li>
                      <li>• Referencia issues en commits con #número</li>
                    </ul>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-semibold flex items-center gap-2">
                      <Code className="w-4 h-4" />
                      Documentación
                    </h4>
                    <ul className="text-sm space-y-2 text-gray-600 dark:text-gray-400">
                      <li>• README.md completo con descripción</li>
                      <li>• Instrucciones de instalación y uso</li>
                      <li>• Guía de contribución clara</li>
                      <li>• Mantén documentación actualizada</li>
                    </ul>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-semibold flex items-center gap-2">
                      <GitPullRequest className="w-4 h-4" />
                      Permisos y Seguridad
                    </h4>
                    <ul className="text-sm space-y-2 text-gray-600 dark:text-gray-400">
                      <li>• Revisa accesos regularmente</li>
                      <li>• Usa autenticación de dos factores</li>
                      <li>• Configura ramas protegidas</li>
                      <li>• Establece revisiones obligatorias</li>
                    </ul>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-semibold flex items-center gap-2">
                      <GitMerge className="w-4 h-4" />
                      Integración Continua
                    </h4>
                    <ul className="text-sm space-y-2 text-gray-600 dark:text-gray-400">
                      <li>• Configura GitHub Actions</li>
                      <li>• Automatiza pruebas antes de fusionar</li>
                      <li>• Establece flujos de trabajo definidos</li>
                      <li>• Recibe notificaciones de fallos</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Git Tab */}
          <TabsContent value="git" className="space-y-6">
            {/* What is Git */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Terminal className="w-5 h-5" />
                  ¿Qué es Git?
                </CardTitle>
                <CardDescription>
                  El sistema de control de versiones distribuido más popular
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-gray-700 dark:text-gray-300">
                  Git es un sistema de control de versiones distribuido creado por Linus Torvalds que permite:
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Registrar el historial completo de cambios en el código</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Trabajar simultáneamente en diferentes funcionalidades</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Revertir a versiones anteriores si es necesario</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Colaborar con otros desarrolladores eficientemente</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Basic Commands */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Code className="w-5 h-5" />
                  Comandos Básicos y Flujo de Trabajo
                </CardTitle>
                <CardDescription>
                  Los comandos esenciales que necesitas conocer
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <h4 className="font-semibold">Configuración Inicial</h4>
                    <div className="space-y-2">
                      <div className="bg-gray-100 dark:bg-gray-800 p-3 rounded-lg">
                        <code className="text-sm">git config --global user.name "Tu Nombre"</code>
                      </div>
                      <div className="bg-gray-100 dark:bg-gray-800 p-3 rounded-lg">
                        <code className="text-sm">git config --global user.email "tu@email.com"</code>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-semibold">Inicialización y Clonación</h4>
                    <div className="space-y-2">
                      <div className="bg-gray-100 dark:bg-gray-800 p-3 rounded-lg">
                        <code className="text-sm">git init</code>
                        <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">Iniciar nuevo repositorio</p>
                      </div>
                      <div className="bg-gray-100 dark:bg-gray-800 p-3 rounded-lg">
                        <code className="text-sm">git clone URL-del-repositorio</code>
                        <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">Clonar repositorio existente</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-semibold">Flujo de Trabajo Básico</h4>
                    <div className="space-y-2">
                      <div className="bg-gray-100 dark:bg-gray-800 p-3 rounded-lg">
                        <code className="text-sm">git add .</code>
                        <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">Añadir archivos al staging</p>
                      </div>
                      <div className="bg-gray-100 dark:bg-gray-800 p-3 rounded-lg">
                        <code className="text-sm">git commit -m "Mensaje descriptivo"</code>
                        <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">Confirmar cambios</p>
                      </div>
                      <div className="bg-gray-100 dark:bg-gray-800 p-3 rounded-lg">
                        <code className="text-sm">git push origin main</code>
                        <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">Enviar cambios remoto</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-semibold">Gestión de Ramas</h4>
                    <div className="space-y-2">
                      <div className="bg-gray-100 dark:bg-gray-800 p-3 rounded-lg">
                        <code className="text-sm">git branch nombre-rama</code>
                        <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">Crear nueva rama</p>
                      </div>
                      <div className="bg-gray-100 dark:bg-gray-800 p-3 rounded-lg">
                        <code className="text-sm">git checkout nombre-rama</code>
                        <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">Cambiar de rama</p>
                      </div>
                      <div className="bg-gray-100 dark:bg-gray-800 p-3 rounded-lg">
                        <code className="text-sm">git merge nombre-rama</code>
                        <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">Fusionar ramas</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Advanced Usage */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <GitBranch className="w-5 h-5" />
                  Uso Avanzado
                </CardTitle>
                <CardDescription>
                  Comandos avanzados para manejar situaciones complejas
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-semibold">Resolución de Conflictos</h4>
                    <ol className="text-sm space-y-2 text-gray-600 dark:text-gray-400">
                      <li>1. Identificar conflictos: <code className="bg-gray-100 px-1">git status</code></li>
                      <li>2. Editar archivos para resolver conflictos</li>
                      <li>3. Marcar como resueltos: <code className="bg-gray-100 px-1">git add archivo</code></li>
                      <li>4. Completar merge: <code className="bg-gray-100 px-1">git commit</code></li>
                    </ol>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-semibold">Rebasing</h4>
                    <div className="space-y-2">
                      <div className="bg-gray-100 dark:bg-gray-800 p-2 rounded">
                        <code className="text-sm">git rebase base-branch</code>
                      </div>
                      <div className="bg-gray-100 dark:bg-gray-800 p-2 rounded">
                        <code className="text-sm">git rebase -i HEAD~n</code>
                      </div>
                      <p className="text-xs text-gray-600 dark:text-gray-400">Reorganizar historial de commits</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-semibold">Stash</h4>
                    <div className="space-y-2">
                      <div className="bg-gray-100 dark:bg-gray-800 p-2 rounded">
                        <code className="text-sm">git stash</code>
                      </div>
                      <div className="bg-gray-100 dark:bg-gray-800 p-2 rounded">
                        <code className="text-sm">git stash pop</code>
                      </div>
                      <p className="text-xs text-gray-600 dark:text-gray-400">Guardar cambios temporalmente</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-semibold">Revertir Cambios</h4>
                    <div className="space-y-2">
                      <div className="bg-gray-100 dark:bg-gray-800 p-2 rounded">
                        <code className="text-sm">git revert commit-id</code>
                      </div>
                      <div className="bg-gray-100 dark:bg-gray-800 p-2 rounded">
                        <code className="text-sm">git reset --hard commit-id</code>
                      </div>
                      <p className="text-xs text-gray-600 dark:text-gray-400">Deshacer cambios específicos</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Git Best Practices */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lightbulb className="w-5 h-5" />
                  Buenas Prácticas con Git
                </CardTitle>
                <CardDescription>
                  Optimiza tu flujo de trabajo y mantén un historial limpio
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-semibold">Organización de Commits</h4>
                    <ul className="text-sm space-y-2 text-gray-600 dark:text-gray-400">
                      <li>• Commits pequeños y enfocados</li>
                      <li>• Agrupa cambios lógicos</li>
                      <li>• No mezclar formato con funcionalidad</li>
                      <li>• Commitea regularmente</li>
                    </ul>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-semibold">Mensajes Claros</h4>
                    <ul className="text-sm space-y-2 text-gray-600 dark:text-gray-400">
                      <li>• Formato: tipo: descripción concisa</li>
                      <li>• Tipos: feat, fix, docs, style, refactor</li>
                      <li>• Explica el "qué" y "porqué"</li>
                      <li>• Usa imperativo presente</li>
                    </ul>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-semibold">Ramas Temáticas</h4>
                    <ul className="text-sm space-y-2 text-gray-600 dark:text-gray-400">
                      <li>• Una rama por funcionalidad</li>
                      <li>• Nombres descriptivos</li>
                      <li>• Mantén main estable</li>
                      <li>• Elimina ramas fusionadas</li>
                    </ul>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-semibold">Uso de Etiquetas</h4>
                    <ul className="text-sm space-y-2 text-gray-600 dark:text-gray-400">
                      <li>• Versionado semántico</li>
                      <li>• Etiqueta versiones importantes</li>
                      <li>• Envía etiquetas al remoto</li>
                      <li>• Documenta releases</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Learning Activities */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="w-5 h-5" />
              Actividad de Aprendizaje
            </CardTitle>
            <CardDescription>
              Practica lo que has aprendido con estas tareas hands-on
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-2 gap-4">
              {[
                {
                  id: 'setup',
                  title: 'Configuración Inicial',
                  description: 'Crea cuenta en GitHub, configura Git localmente y crea tu primer repositorio',
                  steps: [
                    'Crear cuenta en GitHub',
                    'Configurar Git con nombre y email',
                    'Crear repositorio "mi-primer-proyecto"',
                    'Clonar y hacer primer commit'
                  ]
                },
                {
                  id: 'branches',
                  title: 'Trabajo con Ramas',
                  description: 'Practica creación y gestión de ramas para desarrollo de funcionalidades',
                  steps: [
                    'Crear rama "desarrollo"',
                    'Añadir nuevos archivos',
                    'Hacer commits descriptivos',
                    'Fusionar con rama principal'
                  ]
                },
                {
                  id: 'collaboration',
                  title: 'Colaboración',
                  description: 'Invita a un compañero y practiquen pull requests juntos',
                  steps: [
                    'Invitar colaborador al repositorio',
                    'Compañero crea rama y cambios',
                    'Abrir pull request',
                    'Revisar y fusionar cambios'
                  ]
                },
                {
                  id: 'conflicts',
                  title: 'Resolución de Conflictos',
                  description: 'Practica resolución de conflictos de merge en equipo',
                  steps: [
                    'Dos personas editan mismo archivo',
                    'Intentar fusionar cambios',
                    'Resolver conflictos manualmente',
                    'Documentar proceso'
                  ]
                }
              ].map((activity) => (
                <div key={activity.id} className="border rounded-lg p-4 space-y-3">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h4 className="font-semibold flex items-center gap-2">
                        {completedActivities.includes(activity.id) && (
                          <CheckCircle className="w-4 h-4 text-green-500" />
                        )}
                        {activity.title}
                      </h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                        {activity.description}
                      </p>
                    </div>
                    <Button
                      variant={completedActivities.includes(activity.id) ? "secondary" : "outline"}
                      size="sm"
                      onClick={() => toggleActivity(activity.id)}
                    >
                      {completedActivities.includes(activity.id) ? 'Completado' : 'Marcar'}
                    </Button>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-medium text-gray-700 dark:text-gray-300">Pasos:</p>
                    <ul className="text-xs space-y-1 text-gray-600 dark:text-gray-400 ml-4">
                      {activity.steps.map((step, index) => (
                        <li key={index}>• {step}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recommended Resources */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ExternalLink className="w-5 h-5" />
              Enlaces Recomendados
            </CardTitle>
            <CardDescription>
              Recursos adicionales para profundizar tu aprendizaje
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-1 gap-4">
              {[
                {
                  title: 'Presentación Completa',
                  description: 'Guía detallada de Git y GitHub en la gestión de proyectos',
                  url: 'https://gamma.app/docs/Documenta-Tu-Exito-Git-y-GitHub-en-la-Gestion-de-Proyectos-j37yj628zdgwf2v?mode=doc'
                },
                {
                  title: 'Explicación Resumida de GitHub',
                  description: 'Introducción práctica y concisa a GitHub',
                  url: 'https://frankyesid.github.io/Pagina_introduccion_github/'
                },
                {
                  title: 'Ruta de Aprendizaje Microsoft',
                  description: 'Curso oficial de Microsoft sobre Git y GitHub',
                  url: 'https://learn.microsoft.com/es-es/training/github/'
                },
                {
                  title: 'Ruta Práctica Interactiva',
                  description: 'Tutorial visual e interactivo para aprender comandos de Git',
                  url: 'https://learngitbranching.js.org/?locale=es_ES'
                }
              ].map((resource, index) => (
                <div key={index} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                  <div className="flex-1">
                    <h4 className="font-semibold text-blue-600 dark:text-blue-400 hover:underline">
                      <a href={resource.url} target="_blank" rel="noopener noreferrer">
                        {resource.title}
                      </a>
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                      {resource.description}
                    </p>
                  </div>
                  <ExternalLink className="w-4 h-4 text-gray-400 ml-4 flex-shrink-0" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="text-center mt-12 pt-8 border-t border-gray-200 dark:border-gray-700">
          <p className="text-gray-600 dark:text-gray-400">
            Created with ❤️ for developers learning Git and GitHub
          </p>
        </div>
      </div>
    </div>
  )
}