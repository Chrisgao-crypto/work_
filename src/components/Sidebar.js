export default {
    props: {
        activeModule: {
            type: String,
            default: '安全管理'
        }
    },
    template: `
        <div class="app-sidebar">
            <el-menu
                default-active="dangerous-operations"
                class="el-menu-vertical-demo"
                background-color="#fff"
                text-color="#303133"
                active-text-color="#409eff"
                :unique-opened="true"
                v-if="activeModule === '安全管理'"
            >
                <!-- Safety Management Menu Structure -->
                <el-menu-item index="hidden-danger">
                    <el-icon><CircleCheck /></el-icon>
                    <span>隐患排查</span>
                </el-menu-item>
                
                <el-menu-item index="org">
                    <el-icon><User /></el-icon>
                    <span>组织及职工</span>
                </el-menu-item>
                
                <el-menu-item index="video">
                    <el-icon><VideoCamera /></el-icon>
                    <span>视频学习</span>
                </el-menu-item>
                
                <el-menu-item index="governance">
                    <el-icon><Tools /></el-icon>
                    <span>隐患治理</span>
                </el-menu-item>
                
                <el-menu-item index="risk-list">
                    <el-icon><List /></el-icon>
                    <span>风险清单</span>
                </el-menu-item>
                
                <el-menu-item index="dangerous-operations">
                    <el-icon><Warning /></el-icon>
                    <span>特殊作业</span>
                </el-menu-item>
                
                <el-menu-item index="key-monitoring">
                    <el-icon><View /></el-icon>
                    <span>关键机泵监测</span>
                </el-menu-item>
                
                <el-menu-item index="process-opt">
                    <el-icon><Operation /></el-icon>
                    <span>工艺报警优化</span>
                </el-menu-item>
                
                <el-menu-item index="location">
                    <el-icon><Location /></el-icon>
                    <span>人员定位</span>
                </el-menu-item>
                
                <el-menu-item index="contractor">
                    <el-icon><Document /></el-icon>
                    <span>承包商管理</span>
                </el-menu-item>
            </el-menu>
            
            <div v-else style="padding: 20px; text-align: center; color: #909399;">
                {{ activeModule }} 模块菜单
            </div>
        </div>
    `
}