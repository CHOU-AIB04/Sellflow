import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

const LandingPgaes = [
  {
    LandingPage: "INV001",
    Orders: "100",
    Visits: "250",
    Conversion: "40%",
    Profits: "$250.00",
  },
  {
    LandingPage: "INV002",
    Orders: "150",
    Visits: "300",
    Conversion: "50%",
    Profits: "$300.00",
  },
  {
    LandingPage: "INV003",
    Orders: "200",
    Visits: "400",
    Conversion: "55%",
    Profits: "$450.00",
    paymentMethod: "PayPal",
  },
  {
    LandingPage: "INV004",
    Orders: "120",
    Visits: "280",
    Conversion: "45%",
    Profits: "$320.00",
  },
  {
    LandingPage: "INV005",
    Orders: "180",
    Visits: "350",
    Conversion: "51%",
    Profits: "$420.00",
  },
  {
    LandingPage: "INV006",
    Orders: "150",
    Visits: "300",
    Conversion: "50%",
    Profits: "$300.00",
  },
  {
    LandingPage: "INV007",
    Orders: "120",
    Visits: "280",
    Conversion: "45%",
    Profits: "$320.00",
  },
  {
    LandingPage: "INV008",
    Orders: "100",
    Visits: "250",
    Conversion: "40%",
    Profits: "$250.00",
  },
  {
    LandingPage: "INV009",
    Orders: "130",
    Visits: "320",
    Conversion: "42%",
    Profits: "$350.00",
  },
]

export default function LPTable() {
  return (
    <div className="border rounded-2xl border-neutral-600/50 p-3">
        <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Landing Page</TableHead>
          <TableHead>Orders</TableHead>
          <TableHead>Visits</TableHead>
          <TableHead>Conversion</TableHead>
          <TableHead className="text-right">Profits</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {LandingPgaes.map((landingPage) => (
          <TableRow key={landingPage.LandingPage}>
            <TableCell className="font-medium">{landingPage.LandingPage}</TableCell>
            <TableCell>{landingPage.Orders}</TableCell>
            <TableCell>{landingPage.Visits}</TableCell>
            <TableCell>{landingPage.Conversion}</TableCell>
            <TableCell className="text-right">{landingPage.Profits}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
    </div>
  )
}
