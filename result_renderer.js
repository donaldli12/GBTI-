import { personalities } from './data.js';

export function renderResult(code) {
    const data = personalities[code];
    const resSection = document.getElementById('result-container');
    
    resSection.classList.remove('hidden');
    gsap.fromTo(resSection, { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 1 });

    document.getElementById('res-code').textContent = code;
    document.getElementById('res-title').textContent = data.title;
    document.getElementById('res-nickname').textContent = data.nickname;
    document.getElementById('res-desc').textContent = data.desc;
    document.getElementById('res-star').textContent = data.star;
    

    const imgEl = document.getElementById('res-img');
    imgEl.src = data.img;

    const chartDom = document.getElementById('radar-chart');
    const myChart = echarts.init(chartDom);
    
    const option = {
        radar: {
            indicator: [
                { name: '社交倾向', max: 100 },
                { name: '技术深度', max: 100 },
                { name: '进攻性', max: 100 },
                { name: '稳定性', max: 100 },
                { name: '抗压能力', max: 100 },
                { name: '球场直觉', max: 100 }
            ],
            shape: 'polygon',
            splitNumber: 4,
            axisName: { 
                color: '#888', 
                fontSize: 10, 
                fontWeight: 'bold',
                fontFamily: 'Noto Sans SC'
            },
            splitLine: { 
                lineStyle: { color: 'rgba(200, 230, 201, 0.5)', width: 1 } 
            },
            splitArea: { 
                areaStyle: { 
                    color: ['#ffffff', '#fcfdfa', '#f9fdf6', '#f1f8e9'] 
                } 
            },
            axisLine: { 
                lineStyle: { color: '#e8f5e9' } 
            }
        },
        series: [{
            type: 'radar',
            data: [{
                value: data.radar,
                name: data.title,
                symbol: 'circle',
                symbolSize: 6,
                lineStyle: { 
                    color: '#1b5e20', 
                    width: 3 
                },
                itemStyle: { 
                    color: '#1b5e20', 
                    borderColor: '#fff', 
                    borderWidth: 2 
                },
                areaStyle: {
                    color: new echarts.graphic.RadialGradient(0.5, 0.5, 0.5, [
                        { offset: 0, color: 'rgba(27, 94, 32, 0.5)' },
                        { offset: 1, color: 'rgba(27, 94, 32, 0.1)' }
                    ])
                }
            }]
        }]
    };

    myChart.setOption(option);
    

    lucide.createIcons();
    
    window.addEventListener('resize', () => myChart.resize());
    window.scrollTo({ top: 0, behavior: 'smooth' });
}
