import parse from 'html-react-parser';
import { Fragment } from 'react';
import type{ AvailableComponents, ComponentMap, Handlers, ComponentsKeyProps,ComponentPropValue } from 'resultManager/types';

interface CustomComponent{
  onClick: () => void;
  children: string;
  value: string | number;
  className?: string;
}

export const renderCustomHtml = (htmlString:string, componentMap:ComponentMap, handlers:Handlers, availableComponents:AvailableComponents ) => {
  return parse(htmlString, {
    replace: (domNode) => {
      // Solo procesamos nodos de tipo texto
      if (domNode.type === 'text') {
        const text = domNode.data;

        // Buscar patrón {{NombreComponente}}
        const regex = /\{\{([^}]+)\}\}/g;
        const matches = [...text.matchAll(regex)];

        if (matches.length > 0) {
          // Soportamos múltiples marcadores en un mismo nodo de texto
          const parts = [];
          let lastIndex = 0;

          for (const match of matches) {
            const fullMatch = match[0]; // "{{Nombre}}"
            const key = match[1].trim(); // "Nombre"

            // Añadir el texto antes del marcador
            if (match.index > lastIndex) {
              parts.push(text.substring(lastIndex, match.index));
            }

            // Buscar configuración del componente
            const config = componentMap[key];
            if (config) {
              const { component, props } = config;
              // get component
              const Component = availableComponents[component];
              if (!Component) {
                console.warn(`Componente "${component}" no encontrado`);
                parts.push(fullMatch);
                return;
              }

              // Resolver handlers por nombre
              const resolvedProps: Record<ComponentsKeyProps, ComponentPropValue> = { ...props };
              const handlerName = props.onClick;

              if (typeof handlerName === 'string' && handlers[handlerName]) {
                const originalHandler = handlers[handlerName];
                const value = props.value;

                // Reemplazamos el nombre del handler por una función que inyecta el 'value'
                resolvedProps.onClick = () => {
                  originalHandler(value);
                }
              }

              // Añadir el componente React real
              parts.push(<Component key={`${key}-${match.index}`} {...resolvedProps as CustomComponent} />);
            } else {
              // Si no se encuentra, dejar el marcador como texto (o usar fallback)
              parts.push(fullMatch);
            }

            lastIndex = match.index + fullMatch.length;
          }

          // Añadir el texto restante luego del último marcador
          if (lastIndex < text.length) {
            parts.push(text.substring(lastIndex));
          }

          // Devuelve un fragmento con texto + componentes
          return <Fragment>{parts}</Fragment>;
        }
      }

      // Si no es un nodo de texto o no tiene marcadores, dejarlo intacto
      return domNode;
    }
  });
};