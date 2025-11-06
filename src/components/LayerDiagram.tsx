import { ArrowDown, ArrowRight } from "lucide-react";

interface ILayerDiagramProps {
  highlightedLayer: "command-center" | "exchange" | "workspace" | "knowledge-base" | "document-intelligence";
}

export const LayerDiagram = ({ highlightedLayer }: ILayerDiagramProps) => {
  const isCommandCenter = highlightedLayer === "command-center";
  const isExchange = highlightedLayer === "exchange";
  const isWorkspace = highlightedLayer === "workspace";
  const isKnowledgeBase = highlightedLayer === "knowledge-base";
  const isDocumentIntelligence = highlightedLayer === "document-intelligence";

  return (
    <div className="flex flex-col gap-1 w-full max-w-lg mx-auto">
      {/* Top Layer - Command Center */}
      <div
        className={`
          rounded-lg p-2 border-2 transition-all duration-300
          ${isCommandCenter
            ? "bg-gradient-to-r from-accent/20 to-secondary/20 border-secondary shadow-lg"
            : "bg-gray-100 border-gray-300 opacity-60"
          }
        `}
      >
        <div className="text-center">
          <span className={`text-[10px] sm:text-xs font-bold ${isCommandCenter ? "text-primary" : "text-gray-600"}`}>
            Project Command Center
          </span>
        </div>
      </div>

      {/* Arrow Down */}
      <div className="flex justify-center -my-0.5">
        <ArrowDown className="w-3 h-3 text-gray-400" />
      </div>

      {/* Middle Layer - Three Boxes with Workspace Larger */}
      <div className="flex gap-1.5 items-stretch">
        {/* Exchange */}
        <div
          className={`
            rounded-lg p-2 border-2 transition-all duration-300 flex-1
            ${isExchange
              ? "bg-blue-100 border-blue-400 shadow-lg"
              : "bg-gray-100 border-gray-300 opacity-60"
            }
          `}
        >
          <div className="text-center flex items-center justify-center h-full">
            <span className={`text-[10px] font-bold ${isExchange ? "text-blue-700" : "text-gray-600"}`}>
              Exchange
            </span>
          </div>
        </div>

        {/* Workspace - Larger and Featured */}
        <div
          className={`
            rounded-lg p-3 border-3 transition-all duration-300 flex-[1.6]
            ${isWorkspace
              ? "bg-gradient-to-br from-primary/10 to-secondary/10 border-primary shadow-xl"
              : "bg-gray-100 border-gray-300 opacity-60"
            }
          `}
        >
          <div className="text-center flex flex-col items-center justify-center h-full space-y-0.5">
            <span className={`text-xs font-bold ${isWorkspace ? "text-primary" : "text-gray-600"}`}>
              Workspace
            </span>
            <p className={`text-[8px] ${isWorkspace ? "text-primary/70" : "text-gray-500"}`}>
              Core Platform
            </p>
          </div>
        </div>

        {/* Knowledge Base */}
        <div
          className={`
            rounded-lg p-2 border-2 transition-all duration-300 flex-1
            ${isKnowledgeBase
              ? "bg-green-100 border-green-400 shadow-lg"
              : "bg-gray-100 border-gray-300 opacity-60"
            }
          `}
        >
          <div className="text-center flex items-center justify-center h-full">
            <span className={`text-[10px] font-bold ${isKnowledgeBase ? "text-green-700" : "text-gray-600"}`}>
              Knowledge Base
            </span>
          </div>
        </div>
      </div>

      {/* Arrow Down */}
      <div className="flex justify-center -my-0.5">
        <ArrowDown className="w-3 h-3 text-gray-400" />
      </div>

      {/* Bottom Layer - Document Intelligence */}
      <div
        className={`
          rounded-lg p-2 border-2 transition-all duration-300
          ${isDocumentIntelligence
            ? "bg-green-100 border-green-400 shadow-lg"
            : "bg-gray-100 border-gray-300 opacity-60"
          }
        `}
      >
        <div className="text-center">
          <span className={`text-[10px] font-bold ${isDocumentIntelligence ? "text-green-700" : "text-gray-600"}`}>
            Document Intelligence
          </span>
          <p className={`text-[8px] ${isDocumentIntelligence ? "text-green-600" : "text-gray-500"}`}>
            Foundation Layer
          </p>
        </div>
      </div>
    </div>
  );
};
