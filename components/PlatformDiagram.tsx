import { Shield, ShoppingCart, Users, Database, FileText } from "lucide-react";

interface IPlatformDiagramProps {
  className?: string;
}

export const PlatformDiagram = ({ className }: IPlatformDiagramProps) => {
  return (
    <div className={className}>
      <div className="max-w-5xl mx-auto space-y-4 sm:space-y-6">
        {/* Project Command Center Row */}
        <div className="w-full">
          <div className="bg-gradient-to-r from-primary/10 via-secondary/10 to-primary/10 rounded-lg p-3 sm:p-4 shadow-elegant border border-secondary/20">
            <div className="flex items-center justify-center gap-2 sm:gap-3">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center flex-shrink-0">
                <Shield className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
              </div>
              <div className="text-center">
                <h3 className="text-sm sm:text-base md:text-lg font-heading text-primary font-bold">Project Command Center</h3>
                <p className="text-xs sm:text-sm text-muted-foreground">Secure Collaboration with Complete Oversight</p>
              </div>
            </div>
          </div>
        </div>

        {/* Three Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3 md:gap-4 lg:gap-6 w-full">
          {/* Pillar 1: WindShift Exchange */}
          <div className="bg-white rounded-lg sm:rounded-xl md:rounded-2xl shadow-elegant p-2 sm:p-3 md:p-4 lg:p-6 space-y-1 sm:space-y-1.5 md:space-y-2 lg:space-y-4 border sm:border-2 md:border-4 border-secondary min-h-[100px] sm:min-h-[140px] md:min-h-[180px] lg:min-h-[224px] flex flex-col items-center justify-center">
            <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 lg:w-16 lg:h-16 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center flex-shrink-0">
              <ShoppingCart className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 lg:w-8 lg:h-8 text-white" />
            </div>
            <h3 className="font-heading text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl text-primary font-bold text-center leading-tight">WindShift Exchange</h3>
            <p className="text-[9px] sm:text-[10px] md:text-xs lg:text-sm text-muted-foreground text-center leading-tight">Access external vendors and WindShift data sources</p>
          </div>

          {/* Pillar 2: WindShift Workspace */}
          <div className="bg-white rounded-lg sm:rounded-xl md:rounded-2xl shadow-elegant p-2 sm:p-3 md:p-4 lg:p-6 space-y-1 sm:space-y-1.5 md:space-y-2 lg:space-y-4 border sm:border-2 md:border-4 border-secondary min-h-[100px] sm:min-h-[140px] md:min-h-[180px] lg:min-h-[224px] flex flex-col items-center justify-center">
            <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 lg:w-16 lg:h-16 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center flex-shrink-0">
              <Users className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 lg:w-8 lg:h-8 text-white" />
            </div>
            <h3 className="font-heading text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl text-primary font-bold text-center leading-tight">WindShift Workspace</h3>
            <p className="text-[9px] sm:text-[10px] md:text-xs lg:text-sm text-muted-foreground text-center leading-tight">Orchestrate workflows with agent teams and domain-specific tools</p>
          </div>

          {/* Pillar 3: Project Knowledge Base */}
          <div className="bg-white rounded-lg sm:rounded-xl md:rounded-2xl shadow-elegant p-2 sm:p-3 md:p-4 lg:p-6 space-y-1 sm:space-y-1.5 md:space-y-2 lg:space-y-4 border sm:border-2 md:border-4 border-secondary min-h-[100px] sm:min-h-[140px] md:min-h-[180px] lg:min-h-[224px] flex flex-col items-center justify-center">
            <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 lg:w-16 lg:h-16 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center flex-shrink-0">
              <Database className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 lg:w-8 lg:h-8 text-white" />
            </div>
            <h3 className="font-heading text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl text-primary font-bold text-center leading-tight">Project Knowledge Base</h3>
            <p className="text-[9px] sm:text-[10px] md:text-xs lg:text-sm text-muted-foreground text-center leading-tight">Centralized repository for documents and insights</p>
          </div>
        </div>

        {/* Foundation Base */}
        <div className="w-full">
          <div className="bg-gradient-to-r from-primary to-secondary rounded-xl sm:rounded-2xl shadow-2xl p-4 sm:p-6 md:p-8 space-y-2 sm:space-y-4">
            <div className="flex flex-col md:flex-row items-center justify-center gap-3 sm:gap-4 md:gap-6">
              <div className="w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-full bg-white flex items-center justify-center flex-shrink-0">
                <FileText className="w-7 h-7 sm:w-8 sm:h-8 md:w-10 md:h-10 text-primary" />
              </div>
              <div className="text-center md:text-left">
                <h3 className="font-heading text-lg sm:text-xl md:text-2xl text-white font-bold mb-1 sm:mb-2">Document Intelligence</h3>
                <p className="text-xs sm:text-sm md:text-base text-white/90">AI-powered document processing, collections management, and agentic retrieval - the foundation layer</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
