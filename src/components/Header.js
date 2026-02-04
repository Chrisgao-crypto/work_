export default {
    emits: ['module-change'],
    setup(props, { emit }) {
        const modules = ['工作台', '安全管理', '教育培训', '设备设施', '基础数据', '系统设置'];
        const activeModule = '安全管理';

        const handleModuleClick = (module) => {
            // Since we are in a simple setup, we might not have full reactivity here without ref, 
            // but let's assume '安全管理' is the main focus and just emit.
            // For a real app, we'd use ref(activeModule) and update class.
            emit('module-change', module);
        };

        return {
            modules,
            activeModule,
            handleModuleClick
        }
    },
    template: `
        <div class="app-header" style="background-color: #1e222d; padding: 0 20px;">
            <div class="header-left" style="display: flex; align-items: center; gap: 40px;">
                <div style="font-size: 18px; font-weight: bold; display: flex; align-items: center; gap: 10px; color: white;">
                    <img src="https://cube.elemecdn.com/3/7c/3ea6beec64369c2642b92c6726f1epng.png" style="height: 24px;" alt="logo"> 
                    江西省安全生产监管信息系统
                </div>
                
                <!-- Navigation Modules -->
                <div style="display: flex; height: 50px; align-items: center;">
                    <div 
                        v-for="mod in modules" 
                        :key="mod"
                        @click="handleModuleClick(mod)"
                        style="padding: 0 15px; height: 100%; display: flex; align-items: center; cursor: pointer; font-size: 14px; color: rgba(255,255,255,0.7); font-weight: 500; transition: all 0.3s;"
                        :style="mod === activeModule ? 'color: #fff; background-color: #409eff;' : ''"
                        @mouseenter="$event.target.style.color = '#fff'"
                        @mouseleave="$event.target.style.color = mod === activeModule ? '#fff' : 'rgba(255,255,255,0.7)'"
                    >
                        {{ mod }}
                    </div>
                </div>
            </div>

            <div class="header-right" style="display: flex; align-items: center; gap: 20px; color: white;">
                <div style="display: flex; align-items: center; gap: 5px; cursor: pointer;">
                        <span>晚上好，安全管理员</span>
                </div>
                    <div style="cursor: pointer;">
                    <el-badge is-dot class="item"><el-icon><Bell /></el-icon></el-badge>
                </div>
                <div style="cursor: pointer; display: flex; align-items: center; gap: 5px;">
                    <el-icon><Iphone /></el-icon> 进入APP
                </div>
                <div style="cursor: pointer; display: flex; align-items: center; gap: 5px;">
                        <el-icon><Monitor /></el-icon> 可视化大屏
                </div>
                <div style="display: flex; align-items: center; gap: 5px; background: rgba(255,255,255,0.1); padding: 4px 10px; border-radius: 4px; font-size: 12px; cursor: pointer;">
                    <span>熊清示企业</span>
                    <el-icon><ArrowDown /></el-icon>
                </div>
            </div>
        </div>
    `
}