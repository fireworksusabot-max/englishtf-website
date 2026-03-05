import { createWebHistory, createRouter } from "vue-router";
/* Layout */
import Layout from "@/layout";

/**
 * Note: 路由配置项
 *
 * hidden: true                     // 当设置 true 的时候该路由不会再侧边栏出现 如401，login等页面，或者如一些编辑页面/edit/1
 * alwaysShow: true                 // 当你一个路由下面的 children 声明的路由大于1个时，自动会变成嵌套的模式--如组件页面
 *                                  // 只有一个时，会将那个子路由当做根路由显示在侧边栏--如引导页面
 *                                  // 若你想不管路由下面的 children 声明的个数都显示你的根路由
 *                                  // 你可以设置 alwaysShow: true，这样它就会忽略之前定义的规则，一直显示根路由
 * redirect: noRedirect             // 当设置 noRedirect 的时候该路由在面包屑导航中不可被点击
 * name:'router-name'               // 设定路由的名字，一定要填写不然使用<keep-alive>时会出现各种问题
 * query: '{"id": 1, "name": "ry"}' // 访问路由的默认传递参数
 * roles: ['admin', 'common']       // 访问路由的角色权限
 * permissions: ['a:a:a', 'b:b:b']  // 访问路由的菜单权限
 * meta : {
    noCache: true                   // 如果设置为true，则不会被 <keep-alive> 缓存(默认 false)
    title: 'title'                  // 设置该路由在侧边栏和面包屑中展示的名字
    icon: 'svg-name'                // 设置该路由的图标，对应路径src/assets/icons/svg
    breadcrumb: false               // 如果设置为false，则不会在breadcrumb面包屑中显示
    activeMenu: '/system/user'      // 当路由设置了该属性，则会高亮相对应的侧边栏。
  }
 */

// 公共路由
export const constantRoutes = [
  {
    path: "/redirect",
    component: Layout,
    hidden: true,
    children: [
      {
        path: "/redirect/:path(.*)",
        component: () => import("@/views/redirect/index.vue"),
      },
    ],
  },
  {
    path: "/register",
    component: () => import("@/views/register.vue"),
    hidden: true,
  },
  {
    path: "/home/index",
    component: () => import("@/views/index.vue"),
    hidden: true,
  },
  {
    path: "/mobile/index",
    component: () => import("@/views/mobileIndex.vue"),
    hidden: true,
  },
  //  普通管理员
  {
    path: "/root",
    component: () => import("@/layout/root/index"),
    hidden: true,
    children: [
      //  爬虫平台
      {
        path: "/root/bugModule",
        component: () => import("@/views/root/bugModule/index.vue"),
        hidden: true,
        children: [
          {
            name: "SmithsonianmagList",
            path: "/root/SmithsonianmagList",
            component: () =>
              import("@/views/root/bugModule/bugList/news_list.vue"),
            hidden: true,
          },
          {
            path: "/root/bugType",
            component: () => import("@/views/root/bugModule/bugType/index.vue"),
            hidden: true,
          },
        ],
      },
      //  文章管理模块
      {
        path: "/root/articleManageModule",
        component: () => import("@/views/root/articleManageModule/index.vue"),
        hidden: true,
        children: [
          //文章类型管理
          {
            path: "/root/articleManageModule/articleTypeManage",
            hidden: true,
            component: () =>
              import("@/views/root/articleManageModule/articleTypeManage.vue"),
          },
          //文章信息管理
          {
            path: "/root/articleManageModule/articleInfoManage",
            hidden: true,
            component: () =>
              import("@/views/root/articleManageModule/articleInfoManage.vue"),
          },
          //文章信息管理
          {
            path: "/root/articleManageModule/translateArticleManage",
            hidden: true,
            component: () =>
              import(
                "@/views/root/articleManageModule/translateArticleManage.vue"
              ),
          },
        ],
      },
      //  执行任务管理
      {
        path: "/root/webResultTask",
        component: () => import("@/views/root/webResultTask/index.vue"),
        hidden: true,
      },
      //  gpt文章翻译管理模块
      {
        path: "/root/gptArticlePromptManageModule",
        component: () =>
          import("@/views/root/gptArticlePromptManageModule/index.vue"),
        hidden: true,
      },
      //  生词翻译管理模块
      {
        path: "/root/wordTranslateManageModule",
        component: () =>
          import("@/views/root/wordTranslateManageModule/index.vue"),
        hidden: true,
      },
      //  文章热榜管理
      {
        path: "/root/hotArticlesInfoManage",
        component: () =>
          import("@/views/root/hotArticlesInfo/hotArticlesInfoManage.vue"),
        hidden: true,
      },
      // 用户中心
      {
        path: "/root/profile",
        hidden: true,
        component: () => import("@/layout/components/userInfo/index.vue"),
      },
      // 系统词库管理
      {
        path: "/root/wordSysDictionary",
        hidden: true,
        component: () => import("@/views/root/wordSysDictionary/index.vue"),
      },
    ],
  },
  //  学生
  {
    path: "/student",
    component: () => import("@/layout/student/index.vue"),
    hidden: true,
    children: [
      // 学生首页
      {
        path: "/student/",
        hidden: true,
        component: () => import("@/views/student/index.vue"),
      },
      // 学生首页
      {
        path: "/student/home",
        hidden: true,
        component: () => import("@/views/student/home.vue"),
      },
      // 我的任务
      {
        path: "/student/myTask",
        hidden: true,
        component: () => import("@/views/student/myTask/index.vue"),
        children: [
          {
            path: "/student/myTask/classTask/:classId",
            hidden: true,
            component: () => import("@/views/student/myTask/ClassTask.vue"),
          },
        ],
      },
      //  类型跳转
      {
        path: "/student/typeJumpView",
        hidden: true,
        component: () => import("@/views/student/typeJump/typeJumpView.vue"),
      },
      // // // 学生-文章详情
      // {
      //   path: "/student/articleInfo",
      //   hidden: true,
      //   component: () => import("@/views/article/articleInfo/index.vue"),
      // },
      // 用户中心
      {
        path: "/student/profile",
        hidden: true,
        component: () => import("@/views/student/userInfo.vue"),
        children: [
          // 文章收藏
          {
            path: "/student/articleCollection",
            hidden: true,
            component: () =>
              import("@/views/student/collection/ArticleCollection.vue"),
          },
        ],
      },
    ],
  },
  // 教师
  {
    path: "/teacher",
    component: () => import("@/layout/teacher/index.vue"),
    hidden: true,
    children: [
      // 教师首页
      {
        // path: '/teacher/',
        path: "",
        hidden: true,
        component: () => import("@/views/teacher/index.vue"),
      },
      // About us
      {
        // path: '/teacher/aboutUs',
        path: "aboutUs",
        hidden: true,
        component: () => import("@/views/teacher/aboutUs/index.vue"),
      },
      // 教师-我的空间
      {
        path: "/teacher/mySpace",
        // path: "mySpace",
        hidden: true,
        component: () => import("@/views/teacher/mySpace/index.vue"),
        children: [
          // 班组管理
          {
            // path: '/teacher/mySpace/classGroupManage',
            path: "classGroupManage",
            hidden: true,
            component: () =>
              import("@/views/teacher/mySpace/classGroupManage/index.vue"),
          },
          // 学生管理
          {
            // path: '/teacher/mySpace/classGroupManage/classStudentManage/:classId',
            path: "classGroupManage/classStudentManage/:classId",
            hidden: true,
            component: () =>
              import(
                "@/views/teacher/mySpace/classGroupManage/ClassStudentManage.vue"
              ),
          },
          // 班级任务_学生管理
          {
            path: "/teacher/mySpace/classGroupManage/classTask/:classId/:taskInfoId",
            hidden: true,
            component: () =>
              import(
                "@/views/teacher/mySpace/classTask/ClassStudentManage.vue"
              ),
          },
          // 我的收藏
          {
            path: "/teacher/mySpace/myCollect",
            hidden: true,
            component: () =>
              import("@/views/teacher/mySpace/myCollect/index.vue"),
          },
          // 任务草稿
          {
            path: "/teacher/mySpace/taskDraftManage",
            hidden: true,
            component: () =>
              import("@/views/teacher/mySpace/taskDraftManage/index.vue"),
          },
          // 班级任务
          {
            path: "/teacher/mySpace/classTask/:classId?",
            hidden: true,
            component: () =>
              import("@/views/teacher/mySpace/classTask/index.vue"),
          },
          // 个人信息
          {
            path: "/teacher/mySpace/personInfo",
            hidden: true,
            component: () =>
              import("@/views/teacher/mySpace/personInfo/index.vue"),
          },
          // 被邀请码
          {
            path: "/teacher/mySpace/invitedCode",
            hidden: true,
            component: () =>
              import("@/views/teacher/mySpace/invitedCode/index.vue"),
          },
        ],
      },
    ],
  },
  // 助教
  {
    path: "/parent",
    component: () => import("@/layout/parent/index.vue"),
    hidden: true,
    children: [
      // 助教首页
      {
        // path: '/teacher/',
        path: "",
        hidden: true,
        component: () => import("@/views/parent/index.vue"),
      },
      // About us
      {
        path: "aboutUs",
        hidden: true,
        component: () => import("@/views/parent/aboutUs/index.vue"),
      },
      // 助教-我的空间
      {
        path: "/parent/mySpace",
        // path: "mySpace",
        hidden: true,
        component: () => import("@/views/parent/mySpace/index.vue"),
        children: [
          // 助教-小组管理
          {
            path: "classGroupManage",
            hidden: true,
            component: () =>
              import("@/views/parent/mySpace/classGroupManage/index.vue"),
          },
          // 助教-小组成员管理
          {
            // path: '/teacher/mySpace/classGroupManage/classStudentManage/:classId',
            path: "classGroupManage/classStudentManage/:classId",
            hidden: true,
            component: () =>
              import(
                "@/views/parent/mySpace/classGroupManage/ClassStudentManage.vue"
              ),
          },
          // 小组任务_成员管理
          {
            path: "/parent/mySpace/classGroupManage/classTask/:classId/:taskInfoId",
            hidden: true,
            component: () =>
              import("@/views/parent/mySpace/classTask/ClassStudentManage.vue"),
          },
          // 助教-我的收藏
          {
            path: "/parent/mySpace/myCollect",
            hidden: true,
            component: () =>
              import("@/views/parent/mySpace/myCollect/index.vue"),
          },
          // 助教-任务草稿
          {
            path: "/parent/mySpace/taskDraftManage",
            hidden: true,
            component: () =>
              import("@/views/parent/mySpace/taskDraftManage/index.vue"),
          },
          // 助教-成员任务
          {
            path: "/parent/mySpace/classTask/:classId?",
            hidden: true,
            component: () =>
              import("@/views/parent/mySpace/classTask/index.vue"),
          },
          // 助教-个人信息
          {
            path: "/parent/mySpace/personInfo",
            hidden: true,
            component: () =>
              import("@/views/parent/mySpace/personInfo/index.vue"),
          },
          // 助教-被邀请码
          {
            path: "/parent/mySpace/invitedCode",
            hidden: true,
            component: () =>
              import("@/views/parent/mySpace/invitedCode/index.vue"),
          },
        ],
      },
    ],
  },
  //  系统管理员
  {
    path: "/admin",
    component: () => import("@/views/admin/index.vue"),
    hidden: true,
  },
  {
    // TOEFL翻译
    name: "TOEFL",
    path: "/TOEFL",
    component: () =>
      import("@/views/article/articleInfo/MyVocabularyReplacement.vue"),
    hidden: true,
  },
  {
    // 翻译生词
    name: "translateArticleWord",
    path: "/translateArticleWord",
    component: () => import("@/views/student/translateArticleWord.vue"),
    hidden: true,
  },
  // 教师-文章详情
  {
    path: "/teacher/articleInfo",
    component: () => import("@/views/teacher/articleInfo/index.vue"),
    hidden: true,
  },
  // 教师-文章详情-跳转
  {
    // path: '/teacher/typeJumpView/:articleTypeId',
    path: "/teacher/typeJumpView",
    component: () => import("@/views/teacher/articleInfo/typeJumpView.vue"),
    hidden: true,
  },
  {
    // 学生-文章详情
    name: "articleInfo",
    path: "/articleInfo",
    component: () => import("@/views/article/articleInfo/index.vue"),
    hidden: true,
  },
  {
    path: "/login",
    component: () => import("@/views/login.vue"),
    hidden: true,
  },
  {
    path: "/register",
    component: () => import("@/views/register"),
    hidden: true,
  },
  {
    path: "/:pathMatch(.*)*",
    component: () => import("@/views/error/404"),
    hidden: true,
  },
  {
    path: "/401",
    component: () => import("@/views/error/401"),
    hidden: true,
  },
  {
    path: "",
    component: () => import("@/views/index"),
    hidden: true,
  },
  {
    path: "/index",
    component: () => import("@/views/index"),
    hidden: true,
  },
  // {
  //   path: '',
  //   component: Layout,
  //   redirect: '/index',
  //   children: [
  //     {
  //       path: '/index',
  //       component: () => import('@/views/index'),
  //       name: 'Index',
  //       meta: { title: '首页', icon: 'dashboard', affix: true }
  //     }
  //   ]
  // },
  {
    path: "/user",
    component: Layout,
    hidden: true,
    redirect: "noredirect",
    children: [
      {
        path: "profile",
        component: () => import("@/views/system/user/profile/index"),
        name: "Profile",
        meta: { title: "个人中心", icon: "user" },
      },
    ],
  },
];

// 动态路由，基于用户权限动态去加载
export const dynamicRoutes = [
  {
    path: "/system/user-auth",
    component: Layout,
    hidden: true,
    permissions: ["system:user:edit"],
    children: [
      {
        path: "role/:userId(\\d+)",
        component: () => import("@/views/system/user/authRole"),
        name: "AuthRole",
        meta: { title: "分配角色", activeMenu: "/system/user" },
      },
    ],
  },
  {
    path: "/system/role-auth",
    component: Layout,
    hidden: true,
    permissions: ["system:role:edit"],
    children: [
      {
        path: "user/:roleId(\\d+)",
        component: () => import("@/views/system/role/authUser"),
        name: "AuthUser",
        meta: { title: "分配用户", activeMenu: "/system/role" },
      },
    ],
  },
  {
    path: "/system/dict-data",
    component: Layout,
    hidden: true,
    permissions: ["system:dict:list"],
    children: [
      {
        path: "index/:dictId(\\d+)",
        component: () => import("@/views/system/dict/data"),
        name: "Data",
        meta: { title: "字典数据", activeMenu: "/system/dict" },
      },
    ],
  },
  {
    path: "/monitor/job-log",
    component: Layout,
    hidden: true,
    permissions: ["monitor:job:list"],
    children: [
      {
        path: "index/:jobId(\\d+)",
        component: () => import("@/views/monitor/job/log"),
        name: "JobLog",
        meta: { title: "调度日志", activeMenu: "/monitor/job" },
      },
    ],
  },
  {
    path: "/tool/gen-edit",
    component: Layout,
    hidden: true,
    permissions: ["tool:gen:edit"],
    children: [
      {
        path: "index/:tableId(\\d+)",
        component: () => import("@/views/tool/gen/editTable"),
        name: "GenEdit",
        meta: { title: "修改生成配置", activeMenu: "/tool/gen" },
      },
    ],
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes: constantRoutes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition;
    } else {
      return { top: 0 };
    }
  },
});

export default router;
