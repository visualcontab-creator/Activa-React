
import { useSearchParams } from "react-router-dom";
import { getFacturas } from "../../services/apiFacturas";
import * as XLSX from 'xlsx';
import Button from "../../ui/Button";
import { toast } from "react-hot-toast";
import { format } from "date-fns";

function DownloadFacturas() {
    const [searchParams] = useSearchParams();

    async function handleClick() {
        try {
            // 1. Get filters from URL
            const filters = [
                {
                    field: "status",
                    value: searchParams.get("status") || "all",
                    method: "eq",
                },
                {
                    field: "date_bill",
                    value: searchParams.get("startDate"),
                    method: "gte",
                },
                {
                    field: "date_bill",
                    value: searchParams.get("endDate"),
                    method: "lte",
                },
            ];

            const sortByRaw = searchParams.get("sortBy") || "date_bill-desc";
            const [field, direction] = sortByRaw.split("-");
            const sortBy = { field, direction };

            // 2. Fetch all facturas with filters
            const { data: facturas } = await getFacturas({ filters, sortBy });

            if (!facturas || facturas.length === 0) {
                toast.error("No hay facturas para descargar con los filtros seleccionados");
                return;
            }

            // 3. Select and format data
            const dataForExcel = facturas.map(factura => ({
                "Fecha de Creación": factura.created_at ? format(new Date(factura.created_at), "yyyy-MM-dd") : "",
                "Cliente": factura.nombre_cliente,
                "Fecha de Factura": factura.date_bill ? format(new Date(factura.date_bill), "yyyy-MM-dd") : "",
                "Tipo": factura.type,
                "Importe": factura.importe,
                "Categoría": factura.nombre_categoria,
            }));

            // 4. Create worksheet
            const ws = XLSX.utils.json_to_sheet(dataForExcel);

            // 5. Create workbook
            const wb = XLSX.utils.book_new();
            XLSX.utils.book_append_sheet(wb, ws, "Facturas");

            // 6. Download
            XLSX.writeFile(wb, "facturas.xlsx");
            toast.success("Descarga de facturas iniciada");

        } catch (error) {
            toast.error("No se pudieron descargar las facturas");
            console.error(error);
        }
    }

    return (
        <Button onClick={handleClick}>
            Descargar en Excel
        </Button>
    );
}

export default DownloadFacturas;
