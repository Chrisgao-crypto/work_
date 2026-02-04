import { ref, reactive, computed, onMounted, watch, nextTick } from 'vue';

export default {
    props: {
        operationId: {
            type: String,
            default: ''
        },
        autoPrint: {
            type: Boolean,
            default: false
        }
    },
    emits: ['back'],
    setup(props, { emit }) {
        const activeTab = ref('ticket');

        const goBack = () => {
            emit('back');
        };

        const handleDownload = () => {
            // In a real app, this might generate a PDF via backend or jsPDF
            // For this demo, we'll use window.print() and CSS media queries to style it
            window.print();
        };

        // Mock data for detail view
        const detailData = reactive({
            id: 'ZYSQ2026020300065',
            status: '审批中',
            type: '动火作业',
            applyUnit: '电气部',
            applyTime: '2026/02/03 13:49:00',
            workUnit: '检修公司',
            location: '一车间反应釜区域',
            content: '反应釜管道焊接修复',
            level: '二级动火',
            method: '电焊',
            leader: '张三',
            unitPersonnel: '李四',
            safetyBriefer: '王五',
            briefingRecipient: '张三、赵六',
            guardian: '钱七',
            worker: '赵六',
            gasAnalysis: '可燃气体：0%',
            safetyMeasures: '已确认周边无可燃物，灭火器已就位，作业人员劳保穿戴齐全。'
        });

        const approvalSteps = reactive([
            { title: '作业负责人', status: 'finish' },
            { title: '所在单位意见', status: 'process' },
            { title: '安全管理部门意见', status: 'wait' },
            { title: '动火审批人意见', status: 'wait' },
            { title: '岗位当班班长验票', status: 'wait' }
        ]);

        // Mock data for Approval Information tab
        const approvalInfoData = reactive([
            { node: '作业负责人', approver: '张三', status: '通过', signature: '张三', time: '2026/02/03 13:50:00', comment: '同意' },
            { node: '所在单位意见', approver: '李四', status: '审批中', signature: '', time: '', comment: '' },
            { node: '安全管理部门意见', approver: '王五', status: '待审批', signature: '', time: '', comment: '' },
            { node: '动火审批人意见', approver: '赵六', status: '待审批', signature: '', time: '', comment: '' },
            { node: '岗位当班班长验票', approver: '钱七', status: '待审批', signature: '', time: '', comment: '' }
        ]);

        // Mock data for Operation Records tab
        const operationRecordsData = reactive({
            gasAnalysis: [
                { time: '2026/02/03 13:40:00', location: '作业点', result: '合格', content: '可燃气体 0%', analyst: '化验员A' },
                { time: '2026/02/03 14:40:00', location: '作业点', result: '合格', content: '可燃气体 0%', analyst: '化验员B' }
            ],
            videos: [
                { id: 1, title: '作业前环境确认', url: '#', thumbnail: 'https://via.placeholder.com/150?text=Video1', time: '2026/02/03 13:45:00' },
                { id: 2, title: '作业过程监控', url: '#', thumbnail: 'https://via.placeholder.com/150?text=Video2', time: '2026/02/03 14:00:00' }
            ],
            issues: [
                { time: '2026/02/03 14:15:00', description: '灭火器位置摆放不当', status: '已整改', handler: '张三' }
            ],
            suspensions: [
                { time: '2026/02/03 14:30:00', reason: '现场风力过大', operator: '李四', restoreTime: '2026/02/03 14:45:00' }
            ]
        });

        const activeStepIndex = computed(() => {
            const idxProcessing = approvalInfoData.findIndex(x => x.status === '审批中');
            if (idxProcessing >= 0) return idxProcessing;
            const passedIdxs = approvalInfoData
                .map((x, i) => ({ x, i }))
                .filter(y => y.x.status === '通过')
                .map(y => y.i);
            if (passedIdxs.length > 0) return passedIdxs[passedIdxs.length - 1];
            return 0;
        });

        const mainStages = reactive([
            { id: 'approval', title: '审批中', description: '作业申请及各级审批' },
            { id: 'work', title: '作业中', description: '现场作业实施及监控' },
            { id: 'acceptance', title: '验收中', description: '作业完成验收及确认' },
            { id: 'archived', title: '已归档', description: '流程结束，资料归档' }
        ]);

        const currentMainStage = computed(() => {
            // Map detailData.status to index 0-3
            const statusMap = {
                '审批中': 0,
                '待作业': 1, // Treat as start of work or end of approval? Assuming between.
                '作业中': 1,
                '待验收': 2,
                '验收中': 2,
                '已归档': 4 // Finished
            };
            return statusMap[detailData.status] !== undefined ? statusMap[detailData.status] : 0;
        });

        const approvalProgress = computed(() => {
            const total = approvalInfoData.length;
            const currentIdx = approvalInfoData.findIndex(item => item.status === '审批中' || item.status === '待审批');
            
            if (currentIdx === -1) {
                // Check if all are passed
                const allPassed = approvalInfoData.every(item => item.status === '通过');
                if (allPassed) {
                    return {
                        currentNode: '审批完成',
                        remaining: 0,
                        percent: 100
                    };
                }
                return { currentNode: '-', remaining: 0, percent: 0 };
            }
            
            return {
                currentNode: approvalInfoData[currentIdx].node,
                remaining: total - 1 - currentIdx,
                percent: Math.floor((currentIdx / total) * 100)
            };
        });

        const formatStepDesc = (step) => `状态：${step.status}；签名：${step.signature || '-' }；时间：${step.time || '-' }；意见：${step.comment || '-' }`;

        onMounted(async () => {
            if (props.autoPrint) {
                activeTab.value = 'ticket';
                await nextTick();
                window.print();
            }
        });

        watch(() => props.autoPrint, async (val) => {
            if (val) {
                activeTab.value = 'ticket';
                await nextTick();
                window.print();
            }
        });

        return {
            activeTab,
            goBack,
            handleDownload,
            detailData,
            approvalSteps,
            approvalInfoData,
            operationRecordsData,
            activeStepIndex,
            formatStepDesc,
            mainStages,
            currentMainStage,
            approvalProgress
        }
    },
    template: `
        <div>
            <div style="margin-bottom: 20px;">
                <el-breadcrumb separator="/">
                    <el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item>
                    <el-breadcrumb-item><span style="cursor: pointer;" @click="goBack">特殊作业</span></el-breadcrumb-item>
                    <el-breadcrumb-item>作业详情</el-breadcrumb-item>
                </el-breadcrumb>
            </div>

            <div style="background-color: #fff; padding: 20px; border-radius: 2px;">
                <div style="margin-bottom: 20px; display: flex; justify-content: space-between; align-items: center;">
                  <div style="font-size: 18px; font-weight: bold;">
                    <el-icon style="margin-right: 5px; vertical-align: middle;"><Document /></el-icon>
                    作业详情 - {{ detailData.id }}
                    <el-tag size="small" style="margin-left: 10px;">{{ detailData.status }}</el-tag>
                  </div>
                  <div>
                    <el-button type="primary" plain @click="handleDownload">打印作业票</el-button>
                    <el-button @click="goBack">返回列表</el-button>
                  </div>
                </div>

                <el-tabs v-model="activeTab" type="card">
                    <el-tab-pane label="作业票" name="ticket">
                        <div class="ticket-container">
                            <div class="ticket-header">
                                <h2>动 火 安 全 作 业 证</h2>
                                <div class="ticket-subtitle">
                                    <span>作业证编号：{{ detailData.id }}</span>
                                    <span>作业级别：{{ detailData.level }}</span>
                                </div>
                            </div>
                            
                            <table class="ticket-table">
                                <tbody>
                                    <tr>
                                        <td class="label">申请单位</td>
                                        <td>{{ detailData.applyUnit }}</td>
                                        <td class="label">申请人</td>
                                        <td>{{ detailData.leader }}</td>
                                        <td class="label">作业证编号</td>
                                        <td>{{ detailData.id }}</td>
                                    </tr>
                                    <tr>
                                        <td class="label">作业单位</td>
                                        <td>{{ detailData.workUnit }}</td>
                                        <td class="label">作业负责人</td>
                                        <td>{{ detailData.leader }}</td>
                                        <td class="label">动火方式</td>
                                        <td>{{ detailData.method }}</td>
                                    </tr>
                                    <tr>
                                        <td class="label">动火地点</td>
                                        <td colspan="5">{{ detailData.location }}</td>
                                    </tr>
                                    <tr>
                                        <td class="label">动火内容</td>
                                        <td colspan="5">{{ detailData.content }}</td>
                                    </tr>
                                    <tr>
                                        <td class="label">动火时间</td>
                                        <td colspan="5">{{ detailData.applyTime }} 至 2026/02/03 17:00:00</td>
                                    </tr>
                                    <tr>
                                        <td class="label">气体分析</td>
                                        <td colspan="5">
                                            <div style="padding: 10px;">
                                                <div>取样时间：2026/02/03 13:40:00</div>
                                                <div>取样位置：作业点</div>
                                                <div>分析人：化验员A</div>
                                                <div>分析数据：{{ detailData.gasAnalysis }}</div>
                                            </div>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td class="label">安全措施</td>
                                        <td colspan="5">
                                            <div style="padding: 10px; text-align: left;">
                                                <div style="margin-bottom: 5px;">1. 动火设备内部构件清理干净，蒸汽吹扫合格。 (是)</div>
                                                <div style="margin-bottom: 5px;">2. 盲板抽堵完毕。 (是)</div>
                                                <div style="margin-bottom: 5px;">3. 灭火器材到位。 (是)</div>
                                                <div style="margin-bottom: 5px;">4. 作业人员穿戴好劳保用品。 (是)</div>
                                                <div style="margin-top: 10px; font-weight: bold;">其他安全措施：{{ detailData.safetyMeasures }}</div>
                                            </div>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td class="label">作业人</td>
                                        <td>{{ detailData.worker }}</td>
                                        <td class="label">监护人</td>
                                        <td>{{ detailData.guardian }}</td>
                                        <td class="label">安全交底人</td>
                                        <td>{{ detailData.safetyBriefer }}</td>
                                    </tr>
                                    <tr>
                                        <td class="label">审批意见</td>
                                        <td colspan="5">
                                            <div style="height: 60px; display: flex; align-items: center; justify-content: center; color: #67c23a; font-weight: bold;">
                                                已审批通过 (2026/02/03 14:00:00)
                                            </div>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </el-tab-pane>
                     <el-tab-pane label="流程信息" name="approval">
                        <div style="display: flex; gap: 40px; padding: 20px;">
                            <!-- Left: Main Process Timeline -->
                            <div style="width: 320px; flex-shrink: 0; border-right: 1px solid #eee; padding-right: 20px;">
                                <div style="margin-bottom: 20px; font-weight: bold; font-size: 16px; color: #303133;">作业全流程进度</div>
                                <el-steps direction="vertical" :active="currentMainStage" finish-status="success">
                                    <el-step v-for="(stage, index) in mainStages" :key="stage.id" :title="stage.title">
                                        <template #description>
                                            <div style="margin-top: 5px; color: #909399; font-size: 13px;">{{ stage.description }}</div>
                                            
                                            <!-- Embedded Approval Progress (Only for '审批中' stage) -->
                                            <div v-if="index === 0 && currentMainStage <= 0" style="margin-top: 15px; background: #f0f9eb; padding: 12px; border-radius: 6px; border: 1px solid #e1f3d8;">
                                                <div style="font-size: 14px; font-weight: bold; color: #67c23a; margin-bottom: 8px;">
                                                    <el-icon style="vertical-align: middle; margin-right: 4px;"><Timer /></el-icon>
                                                    当前审批节点：{{ approvalProgress.currentNode }}
                                                </div>
                                                <div style="font-size: 12px; color: #606266; margin-bottom: 8px;">
                                                    剩余审批步数：<span style="font-weight: bold; color: #f56c6c;">{{ approvalProgress.remaining }}</span> 步
                                                </div>
                                                <el-progress :percentage="approvalProgress.percent" :stroke-width="8" status="success" :show-text="false"></el-progress>
                                            </div>
                                        </template>
                                    </el-step>
                                </el-steps>
                            </div>

                            <!-- Right: Detailed Info based on current stage (Mainly Approval Logs) -->
                            <div style="flex-grow: 1;">
                                <div style="margin-bottom: 20px; font-weight: bold; font-size: 16px; color: #303133;">审批详细记录</div>
                                
                                <el-timeline>
                                    <el-timeline-item
                                        v-for="(activity, index) in approvalInfoData"
                                        :key="index"
                                        :type="activity.status === '通过' ? 'success' : (activity.status === '审批中' ? 'primary' : 'info')"
                                        :color="activity.status === '通过' ? '#67C23A' : (activity.status === '审批中' ? '#409EFF' : '#E4E7ED')"
                                        :timestamp="activity.time"
                                        placement="top">
                                        <el-card shadow="hover" :body-style="{ padding: '15px' }">
                                            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
                                                <h4 style="margin: 0; font-size: 15px;">{{ activity.node }}</h4>
                                                <el-tag :type="activity.status === '通过' ? 'success' : (activity.status === '审批中' ? 'primary' : 'info')" effect="dark" size="small">{{ activity.status }}</el-tag>
                                            </div>
                                            <div style="font-size: 14px; color: #606266; line-height: 1.6;">
                                                <el-row :gutter="20">
                                                    <el-col :span="8">
                                                        <div style="display: flex; align-items: center;">
                                                            <el-icon style="margin-right: 5px;"><User /></el-icon>
                                                            <span>审批人：{{ activity.approver || '-' }}</span>
                                                        </div>
                                                    </el-col>
                                                    <el-col :span="16">
                                                        <div style="display: flex; align-items: center;">
                                                            <el-icon style="margin-right: 5px;"><ChatDotSquare /></el-icon>
                                                            <span>审批意见：{{ activity.comment || '无' }}</span>
                                                        </div>
                                                    </el-col>
                                                </el-row>
                                                <el-row :gutter="20" style="margin-top: 8px;" v-if="activity.signature">
                                                    <el-col :span="24">
                                                        <div style="display: flex; align-items: center;">
                                                            <el-icon style="margin-right: 5px;"><EditPen /></el-icon>
                                                            <span>电子签名：{{ activity.signature }}</span>
                                                        </div>
                                                    </el-col>
                                                </el-row>
                                            </div>
                                        </el-card>
                                    </el-timeline-item>
                                </el-timeline>
                            </div>
                        </div>
                    </el-tab-pane>
                    <el-tab-pane label="作业记录" name="records">
                        <h4 style="margin-top: 0; margin-bottom: 15px; padding-left: 10px; border-left: 4px solid #409EFF;">气体分析数据</h4>
                        <el-table :data="operationRecordsData.gasAnalysis" style="width: 100%; margin-bottom: 20px;" border size="small">
                            <el-table-column prop="time" label="取样时间"></el-table-column>
                            <el-table-column prop="location" label="取样位置"></el-table-column>
                            <el-table-column prop="content" label="分析数据"></el-table-column>
                            <el-table-column prop="result" label="分析结果">
                                <template #default="scope">
                                    <el-tag type="success" size="small">{{ scope.row.result }}</el-tag>
                                </template>
                            </el-table-column>
                            <el-table-column prop="analyst" label="分析人"></el-table-column>
                        </el-table>

                        <h4 style="margin-bottom: 15px; padding-left: 10px; border-left: 4px solid #409EFF;">作业视频</h4>
                        <div style="display: flex; gap: 20px; margin-bottom: 20px; flex-wrap: wrap;">
                            <div v-for="video in operationRecordsData.videos" :key="video.id" style="width: 200px; border: 1px solid #ebeef5; border-radius: 4px; overflow: hidden;">
                                <div style="height: 120px; background-color: #000; display: flex; align-items: center; justify-content: center; color: #fff; cursor: pointer;">
                                    <el-icon :size="40"><VideoPlay /></el-icon>
                                </div>
                                <div style="padding: 10px;">
                                    <div style="font-size: 14px; font-weight: bold; margin-bottom: 5px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">{{ video.title }}</div>
                                    <div style="font-size: 12px; color: #909399;">{{ video.time }}</div>
                                </div>
                            </div>
                        </div>

                        <h4 style="margin-bottom: 15px; padding-left: 10px; border-left: 4px solid #409EFF;">作业问题</h4>
                        <el-table :data="operationRecordsData.issues" style="width: 100%; margin-bottom: 20px;" border size="small">
                            <el-table-column prop="time" label="记录时间"></el-table-column>
                            <el-table-column prop="description" label="问题描述"></el-table-column>
                            <el-table-column prop="handler" label="处理人"></el-table-column>
                            <el-table-column prop="status" label="状态">
                                <template #default="scope">
                                    <el-tag type="warning" size="small">{{ scope.row.status }}</el-tag>
                                </template>
                            </el-table-column>
                        </el-table>

                        <h4 style="margin-bottom: 15px; padding-left: 10px; border-left: 4px solid #409EFF;">作业中止</h4>
                         <el-table :data="operationRecordsData.suspensions" style="width: 100%;" border size="small">
                            <el-table-column prop="time" label="中止时间"></el-table-column>
                            <el-table-column prop="reason" label="中止原因"></el-table-column>
                            <el-table-column prop="operator" label="操作人"></el-table-column>
                            <el-table-column prop="restoreTime" label="恢复时间"></el-table-column>
                        </el-table>
                    </el-tab-pane>
                </el-tabs>
            </div>
        </div>
    `
}
