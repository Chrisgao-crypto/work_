import { ref, reactive } from 'vue';
import Sidebar from './components/Sidebar.js';
import Header from './components/Header.js';
import DangerousOperations from './components/DangerousOperations.js?v=4';
import SpecialOperationDetail from './components/SpecialOperationDetail.js?v=4';

export default {
    components: {
        Sidebar,
        Header,
        DangerousOperations,
        SpecialOperationDetail
    },
    setup() {
        const currentView = ref('list'); // 'list' or 'detail'
        const selectedOperationId = ref('');
        const activeModule = ref('安全管理');

        const handleViewDetail = (id) => {
            selectedOperationId.value = id;
            currentView.value = 'detail';
        };

        const handleBackToList = () => {
            currentView.value = 'list';
            selectedOperationId.value = '';
        };

        const handleModuleChange = (module) => {
            activeModule.value = module;
            // Reset view to list when module changes, or handle accordingly
            if (module !== '安全管理') {
                // For demo purposes, we might just show a placeholder or keep current view 
                // but sidebar will change
            }
        };

        return {
            currentView,
            selectedOperationId,
            activeModule,
            handleViewDetail,
            handleBackToList,
            handleModuleChange
        }
    },
    template: `
        <Header @module-change="handleModuleChange" />
        <div class="main-container">
            <Sidebar :activeModule="activeModule" />
            <div class="app-content">
                <template v-if="activeModule === '安全管理'">
                    <DangerousOperations 
                        v-if="currentView === 'list'" 
                        @view-detail="handleViewDetail"
                    />
                    <SpecialOperationDetail 
                        v-else 
                        :operationId="selectedOperationId"
                        @back="handleBackToList"
                    />
                </template>
                <div v-else style="padding: 20px; text-align: center; color: #909399; font-size: 18px; margin-top: 50px;">
                    {{ activeModule }} 模块内容区域
                </div>
            </div>
        </div>
    `
}
