import {
  HiOutlineBriefcase,
  HiOutlineCheck,
  HiOutlineCloudArrowUp,
  HiArchiveBoxXMark as HiOutlineChartBar,
} from 'react-icons/hi2';


import Stat from './Stat';
//import { formatCurrency } from '../../utils/helpers';

function Stats({ bookings, confirmedStays, numDays, cabinCount }) {
  // Stat 1)

const numBookings = bookings?.length ?? 0;
const sales = bookings?.filter(b => b.status === 'Pendiente').length ?? 0;
const checkins = bookings?.filter(b => b.status === 'Procesado').length ?? 0;
const occupation = bookings?.filter(b => b.status === 'Rechazado').length ?? 0;

  // We will use a trick to calculate occupancy rate. It's not 100% accurate, but we want to keep it simple. We know we can have a total of 'numDays * cabinCount' days to occupy, and we also know how many days were actually booked. From this, we can compute the percentage
 // const occupation =
 //   confirmedStays.reduce((acc, cur) => acc + cur.numNights, 0) /
  //  (numDays * cabinCount);

  return (
    <>
      <Stat
        icon={<HiOutlineCloudArrowUp />}
        title='Facturas Subidas'
        value={numBookings}
        color='blue'
      />
      <Stat
        icon={<HiOutlineBriefcase />}
        title='Pendientes'
        value={sales}
        color='green'
      />
      <Stat
        icon={<HiOutlineCheck />}
        title='Procesadas'
        value={checkins}
        color='indigo'
      />
      <Stat
        icon={<HiOutlineChartBar />}
        title='Rechazadas'
        value={occupation}
        //value={Math.round(occupation * 100) + '%'}
        color='red'
      />
    </>
  );
}

export default Stats;
