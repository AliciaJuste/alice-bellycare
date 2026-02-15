// frontend/src/pages/HistoryPage.tsx
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { CalendarIcon, Filter, Search } from 'lucide-react';

export function HistoryPage() {
  return (
    <div className="flex-1 space-y-4 p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Historial de Registros</h2>
        <div className="flex items-center space-x-2">
          {/* Date Picker Placeholder */}
          <Button variant="outline" className="gap-2">
            <CalendarIcon className="h-4 w-4" />
            <span>Seleccionar Fecha</span>
          </Button>
          <Button variant="default">Exportar</Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Filtrar y Buscar</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-grow">
              <Input placeholder="Buscar por descripción..." className="pl-8" />
              <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            </div>
            <Select>
              <SelectTrigger className="w-[180px]">
                <Filter className="mr-2 h-4 w-4" />
                <SelectValue placeholder="Tipo de Evento" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos</SelectItem>
                <SelectItem value="meal">Comida</SelectItem>
                <SelectItem value="symptom">Síntoma</SelectItem>
                <SelectItem value="lifestyle">Factor de Vida</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="secondary">Aplicar Filtros</Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Tus Registros</CardTitle>
        </CardHeader>
        <CardContent>
          {/* Placeholder for actual history list */}
          <div className="h-[400px] flex items-center justify-center text-muted-foreground">
            <p>Aquí se mostrará tu historial de registros.</p>
          </div>
          <Separator className="my-4" />
          <div className="flex justify-center">
            <Button variant="ghost">Cargar más</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
