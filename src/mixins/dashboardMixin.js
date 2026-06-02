import CardBarChart from '../components/Cards/CardBarChart';
import CardLineChart from '../components/Cards/CardLineChart';
import WidgetCounter from '../components/Widgets/WidgetCounter';
import CardProjectTable from '../components/Cards/CardProjectTable';
import CardOrderHistory from '../components/Cards/CardOrderHistory';
import CardInfo from '../components/Cards/CardInfo';
import CardInfo2 from '../components/Cards/CardInfo2';

import { stats, tableColumns, tableData } from '../data/dashboardData';

export default {
	components: {
		CardBarChart,
		CardLineChart,
		WidgetCounter,
		CardProjectTable,
		CardOrderHistory,
		CardInfo,
		CardInfo2,
	},
	data() {
		return {
			tableData,
			tableColumns,
			stats,
		};
	},
};
