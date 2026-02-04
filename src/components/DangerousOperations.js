import { ref, reactive, computed } from 'vue';

export default {
    emits: ['view-detail'],
    setup(props, { emit }) {
        const form = reactive({
            type: '全部',
            date: [],
            number: '',
            unit: '',
            status: '全部'
        });

        // Updated Quick Filter options
        const quickFilters = reactive([
            { label: '全部', value: '全部', active: true },
            { label: '审批中', value: '审批中', active: false },
            { label: '待作业', value: '待作业', active: false },
            { label: '作业中', value: '作业中', active: false },
            { label: '待验收', value: '待验收', active: false },
            { label: '已归档', value: '已归档', active: false },
            { label: '作业中止', value: '作业中止', active: false },
            { label: '已作废', value: '已作废', active: false },
            { label: '夜间作业', value: '夜间作业', active: false },
            { label: '节假日作业', value: '节假日作业', active: false }
        ]);

        // Updated Mock Data with new status enums
        // Enums: 审批中, 待作业, 作业中, 待验收, 已归档, 作业中止, 已作废
        // Added: location, content, leader, actualTime, timeTags
        const tableData = ref([
            { id: 'ZYSQ2026020300072', type: '动火作业', level: '二级', unit: '电气部', time: '2026/02/03 15:00:00', applicant: '张三', status: '作业中止', location: '配电室', content: '更换保险丝', leader: '王五', actualTime: '2026/02/03 23:30:00 - 2026/02/04 01:30:00', timeTags: ['夜间'] },
            { id: 'ZYSQ2026020300071', type: '受限空间作业', unit: '车间', time: '2026/02/03 14:55:00', applicant: '李四', status: '已作废', location: '地下储罐', content: '清理残渣', leader: '赵六', actualTime: '-' },
            { id: 'ZYSQ2026020300070', type: '高处作业', level: 'II级', unit: '车间', time: '2026/02/03 14:19:00', applicant: '邹nnv', status: '审批中', location: '二号车间外墙', content: '外墙清洗', leader: '陈七', actualTime: '-' },
            { id: 'ZYSQ2026020300068', type: '吊装作业', unit: '车间', time: '2026/02/03 13:49:00', applicant: '邹nnv', status: '审批中', location: '三号车间', content: '钢材搬运', leader: '周八', actualTime: '-' },
            { id: 'ZYSQ2026020300066', type: '盲板抽堵作业', unit: '江西新余国泰特种化工有限责任公司', time: '2026/02/03 13:48:00', applicant: '邹nnv', status: '作业中', location: '管道区', content: '管道维护', leader: '吴九', actualTime: '2026/02/01 14:00:00 - 2026/02/01 18:00:00', timeTags: ['节假日'] },
            { id: 'ZYSQ2026020300065', type: '动火作业', level: '一级', unit: '电气部', time: '2026/02/03 13:49:00', applicant: '多联龙', status: '待验收', location: '一车间反应釜区域', content: '反应釜管道焊接修复', leader: '张三', actualTime: '2026/02/01 22:30:00 - 2026/02/02 02:30:00', timeTags: ['节假日', '夜间'] },
            { id: 'ZYSQ2026020300064', type: '吊装作业', unit: '车间', time: '2026/02/03 13:49:00', applicant: '邹nnv', status: '待验收', location: '仓库', content: '货物堆叠', leader: '郑十', actualTime: '2026/02/03 15:00:00 - 2026/02/03 17:00:00' },
            { id: 'ZYSQ2026020300063', type: '高处作业', level: 'III级', unit: '安全管理机构', time: '2026/02/03 11:28:00', applicant: '邹nnv', status: '审批中', location: '办公楼顶', content: '空调外机安装', leader: '刘一', actualTime: '-' },
            { id: 'ZYSQ2026020300051', type: '吊装作业', unit: '安全管理机构', time: '2026/02/03 11:05:00', applicant: '邹nnv', status: '审批中', location: '大门入口', content: '招牌安装', leader: '孙二', actualTime: '-' },
            { id: 'ZYSQ2026020300045', type: '动火作业', level: '特级', unit: '--', time: '2026/02/03 10:30:00', applicant: '邹nnv', status: '待作业', location: '维修间', content: '工具焊接', leader: '朱三', actualTime: '-' },
            { id: 'ZYSQ2026020300040', type: '动火作业', level: '二级', unit: '电气部', time: '2026/02/03 10:28:00', applicant: '多联龙', status: '审批中', location: '配电房', content: '线路改造', leader: '秦四', actualTime: '-' },
            { id: 'ZYSQ2026020300039', type: '受限空间作业', unit: '江西新余国泰特种化工有限责任公司', time: '2026/02/03 10:28:00', applicant: '邹nnv', status: '审批中', location: '污水池', content: '清淤', leader: '何五', actualTime: '-' }
        ]);

        const filteredData = computed(() => {
            const activeFilter = quickFilters.find(f => f.active);
            if (!activeFilter || activeFilter.value === '全部') {
                return tableData.value;
            }
            if (activeFilter.value === '夜间作业') {
                return tableData.value.filter(item => item.timeTags && item.timeTags.includes('夜间'));
            }
            if (activeFilter.value === '节假日作业') {
                return tableData.value.filter(item => item.timeTags && item.timeTags.includes('节假日'));
            }
            return tableData.value.filter(item => item.status === activeFilter.value);
        });

        const getStatusColor = (status) => {
            switch (status) {
                case '审批中': return '#409eff'; // Blue
                case '待作业': return '#e6a23c'; // Orange
                case '作业中': return '#67c23a'; // Green
                case '待验收': return '#409eff'; // Blue
                case '已归档': return '#909399'; // Gray
                case '作业中止': return '#f56c6c'; // Red
                case '已作废': return '#c0c4cc'; // Light Gray
                default: return '#409eff';
            }
        };

        const selectQuickFilter = (index) => {
            // Toggle active state or select one. Assuming single select for now based on radio-button-like appearance, 
            // but requirements say "support filtering...". Let's make it toggleable or single select.
            // Usually these are single select filters.
            const current = quickFilters[index];
            quickFilters.forEach((item, i) => {
                if (i === index) {
                    item.active = !item.active;
                } else {
                    item.active = false;
                }
            });
        };

        const handleView = (row) => {
            emit('view-detail', row.id);
        };
        
        const handlePrint = (row) => {
            window.print();
        };

        return {
            form,
            quickFilters,
            tableData,
            filteredData,
            selectQuickFilter,
            handleView,
            handlePrint,
            getStatusColor
        }
    },
    template: `
        <div>
            <div style="margin-bottom: 20px;">
                <el-breadcrumb separator="/">
                    <el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item>
                    <el-breadcrumb-item>特殊作业</el-breadcrumb-item>
                </el-breadcrumb>
            </div>

            <div class="blue-info-box">
                <el-icon color="#1890ff"><InfoFilled /></el-icon>
                <span>特殊作业：作业过程中可能造成人身伤害事故或财产损失的、具有较大风险和需采取安全技术和管理措施才能进行的作业活动。例如：动火作业、受限空间作业、盲板抽堵作业、高处作业、吊装作业、临时用电作业、动土作业、断路作业。</span>
                <el-button type="primary" link style="margin-left: 5px;">操作指引</el-button>
                <el-icon style="margin-left: auto; cursor: pointer;"><Close /></el-icon>
            </div>

            <div class="card-panel">
                <el-form :inline="true" :model="form" class="demo-form-inline">
                    <el-form-item label="特殊作业类型：">
                        <el-select v-model="form.type" placeholder="全部" style="width: 150px;">
                            <el-option label="全部" value="全部"></el-option>
                            <el-option label="吊装作业" value="吊装作业"></el-option>
                            <el-option label="动火作业" value="动火作业"></el-option>
                            <el-option label="受限空间作业" value="受限空间作业"></el-option>
                            <el-option label="盲板抽堵作业" value="盲板抽堵作业"></el-option>
                        </el-select>
                    </el-form-item>
                    <el-form-item label="作业申请时间：">
                         <el-date-picker
                            v-model="form.date"
                            type="daterange"
                            range-separator="-"
                            start-placeholder="开始时间"
                            end-placeholder="结束时间"
                            style="width: 260px;"
                        />
                    </el-form-item>
                    <el-form-item label="作业单编号：">
                        <el-input v-model="form.number" placeholder="请输入作业单编号" style="width: 180px;"></el-input>
                    </el-form-item>
                    <el-form-item label="作业申请单位（部门）：">
                         <el-select v-model="form.unit" placeholder="请选择作业申请单位（部门）" style="width: 240px;">
                            <el-option label="车间" value="车间"></el-option>
                            <el-option label="电气部" value="电气部"></el-option>
                            <el-option label="安全管理机构" value="安全管理机构"></el-option>
                        </el-select>
                    </el-form-item>
                    <el-form-item>
                        <el-button type="primary">查询</el-button>
                        <el-button>重置</el-button>
                    </el-form-item>
                </el-form>
            </div>

            <!-- New Quick Filter Section -->
            <div class="quick-filter-container">
                <span class="quick-filter-label">快速筛选：</span>
                <div class="quick-filter-buttons">
                    <div 
                        v-for="(item, index) in quickFilters" 
                        :key="index"
                        class="quick-filter-btn"
                        :class="{ active: item.active }"
                        @click="selectQuickFilter(index)"
                    >
                        {{ item.label }}
                    </div>
                </div>
            </div>

            <div class="card-panel">
                <div style="display: flex; justify-content: space-between; margin-bottom: 20px;">
                    <div style="font-size: 16px; font-weight: bold;">特殊作业列表</div>
                    <div>
                         <el-button type="primary" plain>导出作业表</el-button>
                         <el-button icon="Setting" circle></el-button>
                    </div>
                </div>
    
                <el-table :data="filteredData" style="width: 100%" :header-cell-style="{background:'#f5f7fa', color: '#606266'}">
                    <el-table-column type="selection" width="55"></el-table-column>
                    <el-table-column prop="location" label="作业地点" width="180"></el-table-column>
                    <el-table-column prop="content" label="作业内容" min-width="200" show-overflow-tooltip></el-table-column>
                    <el-table-column prop="type" label="特殊作业类型" width="180">
                        <template #default="scope">
                            <span>{{ scope.row.type }}</span>
                            <el-tag v-if="scope.row.level" size="small" effect="plain" style="margin-left: 5px;">{{ scope.row.level }}</el-tag>
                        </template>
                    </el-table-column>
                    <el-table-column prop="unit" label="作业申请单位" width="180"></el-table-column>
                    <el-table-column prop="time" label="作业申请时间" width="180"></el-table-column>
                    <el-table-column prop="leader" label="作业负责人" width="120"></el-table-column>
                    <el-table-column prop="actualTime" label="作业实施时间" width="320">
                        <template #default="scope">
                            <div style="display: flex; align-items: center; gap: 5px; flex-wrap: wrap;">
                                <span>{{ scope.row.actualTime }}</span>
                                <template v-if="scope.row.timeTags && scope.row.timeTags.length">
                                    <el-tag 
                                        v-for="tag in scope.row.timeTags" 
                                        :key="tag" 
                                        size="small" 
                                        :type="tag === '节假日' ? 'danger' : 'warning'" 
                                        effect="plain"
                                    >
                                        {{ tag }}
                                    </el-tag>
                                </template>
                            </div>
                        </template>
                    </el-table-column>
                    <el-table-column label="作业单状态" width="150">
                        <template #default="scope">
                            <span style="display: flex; align-items: center; gap: 5px;">
                                <span :style="{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: getStatusColor(scope.row.status) }"></span>
                                {{ scope.row.status }}
                            </span>
                        </template>
                    </el-table-column>
                    <el-table-column label="操作" width="220" fixed="right">
                        <template #default="scope">
                            <div style="display: flex; align-items: center; gap: 12px;">
                                <el-button type="primary" link @click="handleView(scope.row)">查看</el-button>
                                <el-button type="primary" link @click="handlePrint(scope.row)">打印</el-button>
                                <el-button type="primary" link style="color: #f56c6c;">删除</el-button>
                            </div>
                        </template>
                    </el-table-column>
                </el-table>

                <div style="margin-top: 20px; display: flex; justify-content: flex-end; align-items: center;">
                     <span style="color: #606266; margin-right: 10px;">共 125 条</span>
                     <el-pagination
                        :page-sizes="[10, 20, 30, 40]"
                        layout="prev, pager, next, jumper"
                        :total="125"
                        :default-page-size="10"
                    />
                </div>
            </div>
        </div>
    `
}
