import React from 'react'
import styles from "./styles.module.css"
import BarChart from './BarChart'
import AdminWidgets from '../widgets/AdminWidgets'

const AdminStatistics = () => {
    const {container, barChart, widgets} = styles
    return (
        <div className={`${container}`}>
            <div className={`${widgets}`}>
                <AdminWidgets/>
            </div>
            <div className={`${barChart}`}>
                <h2>اداء الطلبات خلال الشهر</h2>
                <p>عدد الطلبات</p>
                <BarChart/>
            </div>
        </div>
    )
}

export default AdminStatistics