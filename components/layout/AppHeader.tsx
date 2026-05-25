import { Cpu, Upload } from "lucide-react";
import { Badge } from "@/components/common/Badge";
import { Button } from "@/components/common/Button";

type AppHeaderProps = {
  title: string;
};

export function AppHeader({ title }: AppHeaderProps) {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-slate-950/80 px-4 py-4 backdrop-blur-xl sm:px-6 lg:ml-72 lg:px-8">
      <div className="flex items-center justify-between gap-4">
        <div className="min-w-0">
          <p className="text-xs text-slate-500">Minor Project Control Panel</p>
          <h1 className="truncate text-lg font-semibold text-slate-100">{title}</h1>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="success" className="hidden sm:inline-flex">
            <Cpu className="mr-1 h-3 w-3" />
            Model Ready
          </Badge>
          <Button href="/analyze" className="hidden sm:inline-flex">
            <Upload className="h-4 w-4" />
            Upload New Video
          </Button>
        </div>
      </div>
    </header>
  );
}
